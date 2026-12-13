local M = {}
local assets = {}
for _, key in ipairs({"automation_test_track", "cliff", "derby", "driver_training", "east_coast_usa", "glow_city", "gridmap", "hirochi_raceway", "industrial", "italy", "jungle_rock_island", "small_island", "smallgrid", "utah", "west_coast_usa"}) do assets[key] = true end

local function call(module, name, ...)
  if type(module) ~= "table" or type(module[name]) ~= "function" then return nil end
  local ok, value = pcall(module[name], ...)
  return ok and value or nil
end

local function translated(value)
  if type(value) ~= "string" or value == "" then return nil end
  local ok, text = pcall(function() return core_locales.translate(value, value) end)
  return ok and text or value
end

local function numberText(value)
  if type(value) ~= "number" or value ~= value or math.abs(value) == math.huge then return nil end
  return string.format("%.0f", math.floor(value))
end

local function coordinates(pos)
  local kind = type(pos)
  if kind ~= "table" and kind ~= "cdata" and kind ~= "userdata" then return end
  local x, y, z = pos.x, pos.y, pos.z
  if kind == "table" and x == nil then x, y, z = pos[1], pos[2], pos[3] end
  if type(x) == "number" and type(y) == "number" and type(z) == "number" then return x, y, z end
end

function M.new()
  local self = {maps = {}, vehicles = {}, playerCount = nil, playerLimit = nil, vehicleId = nil}

  function self:clearDriving()
    self.race, self.finish, self.drift, self.routeTarget, self.routeName = nil, nil, nil, nil, nil
  end

  function self:raceEvent(data, vehicleId)
    local race = data and data.race
    local state = race and race.states and race.states[vehicleId]
    if not state then return end
    if state.complete then
      if self.race ~= race then return end
      local best
      for _, lap in ipairs(state.historicTimes or {}) do
        if type(lap.duration) == "number" and lap.duration > 0 and lap.duration < (best or math.huge) then best = lap.duration end
      end
      self.race = nil
      if best then
        local ms = math.floor(best * 1000 + 0.5)
        self.finish = {id = vehicleId, untilTime = os.time() + 60, best = string.format("%d:%02d.%03d", math.floor(ms / 60000), math.floor(ms / 1000) % 60, ms % 1000)}
      end
    elseif race.started and state.active then
      self.race, self.finish = race, nil
    elseif self.race == race then
      self.race = nil
    end
  end

  function self:driftScored(points, vehicleId)
    if not vehicleId or type(points) ~= "number" or points < 1 or not (points < math.huge) then return end
    local previous = self.drift
    local best = previous and previous.id == vehicleId and previous.best or 0
    self.drift = {id = vehicleId, last = math.floor(points), best = math.max(best, math.floor(points)), untilTime = os.time() + 60}
  end

  function self:sampleDriving(ctx, config)
    local nav = rawget(extensions, "core_groundMarkers")
    local distance = ctx.trackedPlayer == 0 and call(nav, "currentlyHasTarget") and call(nav, "getPathLength")
    if type(distance) == "number" and distance > 0 and distance < math.huge then
      ctx.flags.route = true
      local imperial = config.units == "imperial" or (config.units == "game" and settings.getValue("uiUnitLength") == "imperial")
      local unit = imperial and 1609.344 or 1000
      if distance < unit / 10 then
        ctx.route_distance = string.format("%.0f %s", imperial and distance / 0.3048 or distance, imperial and "ft" or "m")
      else
        ctx.route_distance = string.format("%.1f %s", distance / unit, imperial and "mi" or "km")
      end
      local x, y, z = coordinates(call(nav, "getTargetPos"))
      local previous = self.routeTarget
      if not x then
        self.routeTarget, self.routeName = nil, nil
      elseif not previous or x ~= previous[1] or y ~= previous[2] or z ~= previous[3] then
        self.routeTarget, self.routeName = {x, y, z}, nil
        local pois = call(rawget(extensions, "gameplay_rawPois"), "getRawPoiListByLevel", ctx.map_id)
        for _, poi in ipairs(type(pois) == "table" and pois or {}) do
          local marker = poi.markerInfo and poi.markerInfo.bigmapMarker
          local px, py, pz = coordinates(marker and marker.pos)
          if px and (px-x)^2 + (py-y)^2 + (pz-z)^2 <= 4 then
            local name = marker.name
            if not name and poi.data and poi.data.missionId then
              local mission = call(gameplay_missions_missions, "getMissionById", poi.data.missionId)
              name = mission and mission.name
            end
            self.routeName = translated(name)
            if self.routeName then break end
          end
        end
      end
      ctx.route_destination = self.routeName
    else
      self.routeTarget, self.routeName = nil, nil
    end
    local id = ctx.vehicleId
    local race = self.race
    local state = id and race and race.states[id]
    if state and state.active and race.started then
      ctx.flags.race = true
      ctx.race_lap = tostring((state.currentLap or 0) + 1)
      ctx.race_status = "Lap " .. ctx.race_lap
    elseif self.finish and self.finish.id == id and os.time() < self.finish.untilTime then
      ctx.flags.race = true
      ctx.race_best_lap = self.finish.best
      ctx.race_status = "Best lap | " .. self.finish.best
    end
    if race and (not state or not race.started) then self.race = nil end
    local score = id and call(rawget(extensions, "gameplay_drift_scoring"), "getScore", id)
    local chain = type(score) == "table" and tonumber(score.cachedScore) or 0
    local drift = self.drift
    if drift and drift.id ~= id then self.drift, drift = nil, nil end
    if chain > 0 or (drift and os.time() < drift.untilTime) then
      ctx.flags.drift = true
      if drift then ctx.drift_last, ctx.drift_best = tostring(drift.last), tostring(drift.best) end
      ctx.drift_status = chain > 0 and "Drifting" or ("Last chain | " .. ctx.drift_last .. " pts")
    end
  end

  function self:observePlayerCount(value)
    local current, maximum = tostring(value):match("(%d+)%s*/%s*(%d+)")
    self.playerCount, self.playerLimit = tonumber(current), tonumber(maximum)
  end

  function self:attachBeamMP()
    local module = rawget(extensions, "UI")
    if self.mpModule == module and module and module.setPlayerCount == self.mpWrapper then return end
    self:detachBeamMP()
    if not module or type(module.setPlayerCount) ~= "function" then return end
    self.mpModule, self.mpOriginal = module, module.setPlayerCount
    local original = self.mpOriginal
    self.mpWrapper = function(value, ...)
      self:observePlayerCount(value)
      return original(value, ...)
    end
    module.setPlayerCount = self.mpWrapper
  end

  function self:detachBeamMP()
    if self.mpModule and self.mpModule.setPlayerCount == self.mpWrapper then self.mpModule.setPlayerCount = self.mpOriginal end
    self.mpModule, self.mpOriginal, self.mpWrapper = nil, nil, nil
  end

  function self:sample(config, telemetry)
    self:attachBeamMP()
    local ctx = {flags = {}, map_asset = "missingnormaltexture"}
    local level = getCurrentLevelIdentifier() or ""
    if level ~= "" then
      ctx.map_id = level
      if not self.maps[level] then
        local data = jsonReadFile("/levels/" .. level .. "/info.json") or {}
        self.maps[level] = translated(data.title or data.name) or level:gsub("_", " "):gsub("^%l", string.upper)
      end
      ctx.map = self.maps[level]
      if assets[level] then ctx.map_asset = "lvl_" .. level end
    end
    local trackedPlayer = config.trackedPlayer or 0
    local multiseat = rawget(extensions, "core_multiseat")
    local joined = call(multiseat, "getJoinedPlayers") or {}
    ctx.localPlayerIndices = {}
    for _, index in ipairs(joined) do
      if type(index) == "number" and index >= 0 and index <= 63 and index % 1 == 0 then ctx.localPlayerIndices[#ctx.localPlayerIndices + 1] = index end
    end
    if #ctx.localPlayerIndices == 0 then ctx.localPlayerIndices = {0} end
    ctx.local_player, ctx.local_players, ctx.trackedPlayer = tostring(trackedPlayer + 1), tostring(#ctx.localPlayerIndices), trackedPlayer
    local vehicle = level ~= "" and getPlayerVehicle(trackedPlayer) or nil
    local vehicleId = vehicle and vehicle:getID() or nil
    if vehicleId ~= self.vehicleId then self.vehicleId = vehicleId self.details = nil end
    if vehicle then
      local key = vehicle:getJBeamFilename()
      ctx.vehicle_model = key
      if key ~= "unicycle" then
        if not self.vehicles[key] then
          local info = jsonReadFile("/vehicles/" .. key .. "/info.json") or {}
          local brand = translated(info.Brand) or ""
          local name = translated(info.Name) or key
          self.vehicles[key] = (brand ~= "" and brand .. " " or "") .. name
        end
        ctx.vehicle = self.vehicles[key]
        if not self.details then self.details = call(core_vehicles, "getVehicleDetails", vehicleId) or (trackedPlayer == 0 and call(core_vehicles, "getCurrentVehicleDetails")) or {} end
        local details = self.details
        ctx.vehicle_config = translated(details.configs and (details.configs.Configuration or details.configs.Name))
          or (details.current and details.current.config_key)
        local velocity = vehicle:getVelocity()
        local speed = velocity:length()
        ctx.speedKmh = math.max(0, speed * 3.6)
        ctx.speed_kmh, ctx.speed_mph = tostring(math.floor(ctx.speedKmh + 0.5)), tostring(math.floor(speed * 2.2369363 + 0.5))
        local imperial = config.units == "imperial" or (config.units == "game" and settings.getValue("uiUnitLength") == "imperial")
        ctx.speed = imperial and ctx.speed_mph .. " mph" or ctx.speed_kmh .. " km/h"
        if telemetry and telemetry.id == vehicleId then
          if telemetry.rpm then ctx.rpm = tostring(math.floor(telemetry.rpm + 0.5)) end
          if telemetry.gear then ctx.gear = tostring(telemetry.gear) end
          if telemetry.fuel then ctx.fuel = tostring(math.floor(telemetry.fuel * 100 + 0.5)) .. "%" end
          if telemetry.running ~= nil then ctx.engine = telemetry.running and "Running" or "Off" end
        end
      end
    end
    ctx.vehicleId = vehicleId
    local flags = ctx.flags
    flags.menu = level == ""
    flags.loading = call(core_gamestate, "getLoadingStatus", "levels") == true
    local rls = rawget(extensions, "overhaul_career_career")
    flags.rls_career = not flags.menu and call(rls, "isActive") == true
    local career = flags.rls_career and rls or career_career
    flags.career = not flags.menu and call(career, "isActive") == true
    flags.splitscreen = not flags.menu and call(multiseat, "isMultiseatActive") == true
    if flags.splitscreen then
      local manager = rawget(extensions, "gameplay_multiseat_gamemodeManager")
      local id = call(manager, "getGamemodeId")
      ctx.split_mode = type(id) == "string" and id:gsub("_", " "):gsub("^%l", string.upper) or "Free roam"
    end
    flags.editor = call(editor, "isEditorActive") == true
    flags.photo = call(ui_pause_photomode, "isPhotomodeSessionActive") == true
    local replay = call(core_replay, "getState")
    flags.replay = type(replay) == "string" and replay ~= "inactive" and replay ~= "idle"
    flags.walking = call(gameplay_walk, "isWalking", trackedPlayer) == true or ctx.vehicle_model == "unicycle"
    local missionId = call(gameplay_missions_missionManager, "getForegroundMissionId")
    if missionId then
      flags.mission = true
      local mission = call(gameplay_missions_missions, "getMissionById", missionId)
      ctx.mission = translated(mission and mission.name) or missionId
    end
    local scenario = call(scenario_scenarios, "getScenario")
    if scenario then flags.scenario = true ctx.mission = ctx.mission or translated(scenario.name) end
    if flags.career then
      local tutorial, delivery, shopping, garage, attributes, saves = career_modules_tutorial, career_modules_delivery_general, career_modules_partShopping, gameplay_garageMode, career_modules_playerAttributes, career_saveSystem
      if flags.rls_career then
        tutorial, delivery = rawget(extensions, "overhaul_career_guide_tutorial"), rawget(extensions, "overhaul_career_logistics_general")
        shopping, garage = rawget(extensions, "overhaul_career_parts_partShopping"), rawget(extensions, "overhaul_integration_services_garageMode")
        attributes, saves = rawget(extensions, "overhaul_career_economy_playerAttributes"), rawget(extensions, "overhaul_career_saveSystem")
        local activities = call(rls.activity, "list")
        if type(activities) == "table" then
          for _, id in ipairs(activities) do
            local definition = call(rls.activity, "get", id)
            if type(definition) == "table" and (definition.role == "foreground" or definition.role == "child" or definition.role == "map" or definition.role == "service") and call(rls.activity, "isActive", id) == true then
              ctx.rls_activity = translated(definition.label) or tostring(id)
              break
            end
          end
        end
      end
      flags.career_tutorial = call(tutorial, "isActive") == true
      flags.career_mission = flags.mission == true
      flags.career_delivery = call(delivery, "isDeliveryModeActive") == true
      flags.career_shopping = call(shopping, "isShoppingSessionActive") == true
      flags.career_walking = flags.walking
      flags.career_garage = call(garage, "isActive") == true
      ctx.career_activity = ctx.rls_activity or "Exploring"
      for _, item in ipairs({{"career_tutorial", "Tutorial"}, {"career_mission", ctx.mission and "Mission: " .. ctx.mission or "Mission"}, {"career_shopping", "Shopping for parts"}, {"career_delivery", "Delivering cargo"}, {"career_garage", "In garage"}, {"career_walking", "Walking"}}) do
        if flags[item[1]] then ctx.career_activity = item[2] break end
      end
      if ctx.rls_activity and not flags.career_tutorial and not flags.career_mission and not flags.career_shopping then ctx.career_activity = ctx.rls_activity end
      ctx.career_money = numberText(call(attributes, "getAttributeValue", "money"))
      local xp = call(attributes, "getAttributeValue", "beamXP")
      ctx.career_beamxp = numberText(xp)
      if ctx.career_beamxp then ctx.career_level = numberText(call(career, "getBeamXPLevel", xp)) end
      ctx.career_profile = call(saves, "getCurrentDisplayName") or call(saves, "getCurrentProfile")
      if type(ctx.career_profile) ~= "string" then ctx.career_profile = nil end
    end
    local network = rawget(extensions, "MPCoreNetwork")
    flags.beammp = call(network, "isMPSession") == true
    if flags.beammp then
      local server = call(network, "getCurrentServer")
      ctx.server = server and server.name and server.name:gsub("%^%w", "") or nil
      local players = call(rawget(extensions, "MPVehicleGE"), "getPlayers")
      if type(players) == "table" then
        local count = 0
        for _ in pairs(players) do count = count + 1 end
        ctx.playerCount = count > 0 and count or self.playerCount
      else ctx.playerCount = self.playerCount end
      ctx.playerLimit = self.playerLimit
      if ctx.playerCount then ctx.players = tostring(ctx.playerCount) end
      if ctx.playerLimit then ctx.max_players = tostring(ctx.playerLimit) end
    else self.playerCount, self.playerLimit = nil, nil end
    flags.freeroam = not flags.menu and not flags.career and not flags.scenario and not flags.mission and not flags.splitscreen
    if flags.menu or flags.loading then self:clearDriving() else self:sampleDriving(ctx, config) end
    ctx.isPaused = call(simTimeAuthority, "getPause") == true
    ctx.paused = ctx.isPaused and "Paused" or "Playing"
    local mode = "Free roam"
    for _, item in ipairs({{"loading", "Loading"}, {"menu", "Main menu"}, {"editor", "World editor"}, {"photo", "Photo mode"}, {"replay", "Replay"}, {"career", "Career"}, {"splitscreen", "Split Screen"}, {"walking", "Walking"}, {"mission", "Mission"}, {"scenario", "Scenario"}, {"beammp", "BeamMP"}}) do
      if flags[item[1]] then mode = item[2] break end
    end
    ctx.mode = mode == "Career" and flags.rls_career and "RLS Career Overhaul" or mode
    ctx.activity = ctx.mode .. (mode == "Career" and " | " .. ctx.career_activity or "") .. (mode == "Split Screen" and " | " .. (flags.walking and "Walking" or ctx.split_mode) or "") .. (ctx.vehicle and not flags.menu and not flags.loading and " | " .. ctx.vehicle or "")
    ctx.location = flags.beammp and (ctx.server or "Multiplayer") or ctx.map or "Main menu"
    if (mode == "Free roam" or mode == "Career" or mode == "BeamMP") and flags.route and not flags.race and not flags.drift then
      local route = (ctx.route_destination and "Driving to " .. ctx.route_destination or "GPS route") .. " | " .. ctx.route_distance
      ctx.activity = mode == "Career" and (ctx.activity .. " | " .. route) or route
    end
    if ctx.isPaused and not flags.menu then ctx.activity = "Paused | " .. ctx.activity end
    local tod = level ~= "" and call(core_environment, "getTimeOfDay")
    if tod and type(tod.time) == "number" then
      local minutes = math.floor(((tod.time + 0.5) % 1) * 1440)
      ctx.time_of_day = string.format("%02d:%02d", math.floor(minutes / 60), minutes % 60)
    end
    return ctx
  end
  return self
end

return M
