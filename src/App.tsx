import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Folder, 
  FileCode, 
  Terminal, 
  Copy, 
  Check, 
  Play, 
  RotateCcw, 
  Code, 
  ChevronRight, 
  ChevronDown, 
  BookOpen, 
  Info,
  Layers,
  Cpu
} from 'lucide-react';

const presets = {
  doubleJump: {
    prompt: "Make a double jump local script for Roblox",
    primary: "StarterPlayer/StarterPlayerScripts/DoubleJump.lua",
    files: {
      "StarterPlayer/StarterPlayerScripts/DoubleJump.lua": {
        name: "DoubleJump.lua",
        type: "local",
        code: `-- LocalScript: DoubleJump.lua
-- Enables double jump mechanics for players

local Players = game:GetService("Players")
local UserInputService = game:GetService("UserInputService")

local player = Players.LocalPlayer
local character = player.Character or player.CharacterAdded:Wait()
local humanoid = character:WaitForChild("Humanoid")

local canDoubleJump = false
local hasDoubleJumped = false
local DOUBLE_JUMP_POWER = 50

humanoid.StateChanged:Connect(function(oldState, newState)
    if newState == Enum.HumanoidStateType.Landed then
        canDoubleJump = false
        hasDoubleJumped = false
    elseif newState == Enum.HumanoidStateType.Freefall then
        task.wait(0.1) -- delay before allowing double jump
        canDoubleJump = true
    end
end)

UserInputService.JumpRequest:Connect(function()
    if canDoubleJump and not hasDoubleJumped then
        hasDoubleJumped = true
        canDoubleJump = false
        
        -- Apply jump force
        humanoid:ChangeState(Enum.HumanoidStateType.Jumping)
        character.PrimaryPart.AssemblyLinearVelocity = Vector3.new(
            character.PrimaryPart.AssemblyLinearVelocity.X,
            DOUBLE_JUMP_POWER,
            character.PrimaryPart.AssemblyLinearVelocity.Z
        )
    end
end)`
      }
    },
    docs: "This script handles player movement actions on the client. It listens to state transitions of the Roblox Humanoid. When the player enters a 'Freefall' state (falling after a jump), it unlocks a double jump opportunity. If a jump request is initiated while falling, it overrides the character's vertical velocity to launch them upward with custom double-jump forces.",
    simLogs: [
      "[Roblox Engine]: Instantiating Client LocalScripts...",
      "[DoubleJump]: LocalPlayer connected (Player_772).",
      "[DoubleJump]: Humanoid root detected.",
      "[Simulator]: Player jumped once (Normal Physics).",
      "[Simulator]: Freefall state entered.",
      "[DoubleJump]: Double jump unlocked!",
      "[Simulator]: Jump button pressed in freefall.",
      "[DoubleJump]: Triggering humanoid jump state override.",
      "[DoubleJump]: Applied 50 units velocity upwards.",
      "[Console]: Simulation completed successfully."
    ]
  },
  dayNight: {
    prompt: "Make a daylight / server-wide night rotation script",
    primary: "ServerScriptService/DayNightCycle.lua",
    files: {
      "ServerScriptService/DayNightCycle.lua": {
        name: "DayNightCycle.lua",
        type: "server",
        code: `-- ServerScript: DayNightCycle.lua
-- Automatically rotates day and night cycles smoothly

local Lighting = game:GetService("Lighting")
local CYCLE_SPEED = 0.15 -- Degrees per second

print("Day/Night Cycle Module loaded. Base cycle: 12 minutes.")

while true do
    -- Update ClockTime based on speed delta
    local minutes = Lighting:GetMinutesAfterMidnight()
    Lighting:SetMinutesAfterMidnight(minutes + CYCLE_SPEED)
    
    -- Apply ambient coloring dynamically
    local hour = Lighting.ClockTime
    if hour > 6 and hour < 18 then
        -- Daytime settings
        Lighting.Ambient = Color3.fromRGB(120, 120, 120)
        Lighting.OutdoorAmbient = Color3.fromRGB(135, 135, 135)
    else
        -- Nighttime settings
        Lighting.Ambient = Color3.fromRGB(20, 20, 40)
        Lighting.OutdoorAmbient = Color3.fromRGB(10, 10, 25)
    end
    
    task.wait(0.05)
end`
      }
    },
    docs: "This script governs global lighting conditions on the Roblox server. It continuously advances Lighting minutes after midnight, smoothly changing clock time. At sunrise (6:00 AM) and sunset (6:00 PM), it dynamically adjusts ambient outdoor values to replicate natural shadows and warm daylight versus cold atmospheric night lighting.",
    simLogs: [
      "[Roblox Engine]: Initializing global Lighting system...",
      "[DayNight]: Loop began. Rate = 0.15min/tick",
      "[DayNight]: Ambient set: Day mode (Color3.fromRGB(120,120,120))",
      "[Lighting]: Clock time advanced to 12:45",
      "[Lighting]: Clock time advanced to 15:30",
      "[Lighting]: Clock time advanced to 17:55",
      "[DayNight]: Evening threshold met. Blending ambient colors...",
      "[DayNight]: Ambient set: Night mode (Color3.fromRGB(20,20,40))",
      "[Lighting]: Clock time advanced to 22:10"
    ]
  },
  coinLeaderboard: {
    prompt: "Create a global leaderstats leaderboard for coins saving",
    primary: "ServerScriptService/Leaderboard.lua",
    files: {
      "ServerScriptService/Leaderboard.lua": {
        name: "Leaderboard.lua",
        type: "server",
        code: `-- ServerScript: Leaderboard.lua
-- Creates global player leaderstats and coin saving

local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
    -- Create leaderstats folder
    local leaderstats = Instance.new("Folder")
    leaderstats.Name = "leaderstats"
    leaderstats.Parent = player
    
    -- Create Coins stat
    local coins = Instance.new("IntValue")
    coins.Name = "Coins"
    coins.Value = 10 -- Starter coins
    coins.Parent = leaderstats
    
    print("Leaderboard initialized for player: " .. player.Name)
    
    -- Add bonus coins periodically
    task.spawn(function()
        while player.Parent do
            task.wait(8)
            if player:FindFirstChild("leaderstats") then
                local currentCoins = player.leaderstats.Coins
                currentCoins.Value = currentCoins.Value + 5
                print("Awarded 5 coins to " .. player.Name)
            end
        end
    end)
end)`
      }
    },
    docs: "Instantiates the official Roblox leaderboard folder structure for every joining client. Adds a numeric 'Coins' attribute to leaderstats, displaying individual player balances in-game. To maintain active session rewards, a server-side routine rewards players with 5 bonus coins at periodic intervals.",
    simLogs: [
      "[Roblox Engine]: Hooking into game.Players connection...",
      "[Simulator]: Simulating player connection: Player_01",
      "[Leaderboard]: Created 'leaderstats' folder for Player_01",
      "[Leaderboard]: Instantiated IntValue 'Coins' with base value = 10",
      "[Roblox Server]: Leaderboard visible to scoreboard UI.",
      "[Simulator]: 8 seconds elapsed.",
      "[Leaderboard]: Awarded 5 coins to Player_01",
      "[Console]: Coins value updated to 15."
    ]
  },
  killBricks: {
    prompt: "Create obstacle lava blocks that instantly kill players on touch",
    primary: "Workspace/Obstacles.lua",
    files: {
      "Workspace/Obstacles.lua": {
        name: "Obstacles.lua",
        type: "server",
        code: `-- ServerScript: Obstacles.lua
-- Handles death triggers for hazardous bricks

local Workspace = game:GetService("Workspace")

local function setupKillBrick(part)
    part.Touched:Connect(function(otherPart)
        local character = otherPart.Parent
        local humanoid = character:FindFirstChildOfClass("Humanoid")
        
        if humanoid and humanoid.Health > 0 then
            -- Inflict fatal damage
            humanoid.Health = 0
            print("Player killed by brick: " .. part.Name)
            
            -- Create a visual explosion effect
            local explosion = Instance.new("Explosion")
            explosion.Position = part.Position
            explosion.Parent = Workspace
        end
    end)
end

-- Scan Workspace for hazardous bricks
for _, part in ipairs(Workspace:GetDescendants()) do
    if part.Name == "KillBrick" or part:HasTag("Hazardous") then
        setupKillBrick(part)
        print("Obstacle registered: " .. part:GetFullName())
    end
end`
      }
    },
    docs: "Checks workspace geometry on server boot to identify any assets named 'KillBrick'. Binds Roblox Physics .Touched connection hooks. If a player character collides with any kill brick, it retrieves their Humanoid component and immediately zeros their health property, instantiating a localized explosion visual effect.",
    simLogs: [
      "[Workspace]: Scanning descendants for 'KillBrick' or tag 'Hazardous'...",
      "[Obstacles]: Registered KillBrick at Workspace.LavaObstacle1",
      "[Obstacles]: Registered KillBrick at Workspace.LavaObstacle2",
      "[Simulator]: Collision detected: Workspace.LavaObstacle1 <-> Character.LeftFoot",
      "[Obstacles]: Humanoid detected. Health = 100",
      "[Obstacles]: Setting humanoid health to 0.",
      "[Roblox Physics]: Explosion instantiated at Vector3(25, -2, -15)",
      "[Simulator]: Player respawning..."
    ]
  },
  tycoonCollector: {
    prompt: "Make a tycoon auto collector script for dropping ores",
    primary: "Workspace/TycoonCollector.lua",
    files: {
      "Workspace/TycoonCollector.lua": {
        name: "TycoonCollector.lua",
        type: "server",
        code: `-- ServerScript: TycoonCollector.lua
-- Automatically collects falling tycoon items and pays the owner

local Workspace = game:GetService("Workspace")
local Players = game:GetService("Players")

local collector = script.Parent
local rewardMultiplier = 1.5

collector.Touched:Connect(function(part)
    if part:AttributeExists("CoinValue") then
        local value = part:GetAttribute("CoinValue") or 10
        local totalPayout = value * rewardMultiplier
        
        -- Find tycoon owner
        local ownerName = collector:GetAttribute("Owner") or "Player_01"
        local player = Players:FindFirstChild(ownerName)
        
        if player and player:FindFirstChild("leaderstats") then
            local coins = player.leaderstats.Coins
            coins.Value = coins.Value + totalPayout
            print("Collected ore: $" .. totalPayout .. " paid to " .. ownerName)
        end
        
        -- Destroy collected ore cleanly
        part:Destroy()
    end
end)`
      }
    },
    docs: "Controls automation in simulator or tycoon systems. By listening for physical contact triggers with custom-attribute ore blocks, it multiplies their valuation and increments the associated owner's leaderboard wallet. The physical ore is safely recycled from physics memory.",
    simLogs: [
      "[Roblox Physics]: Auto-collector loaded at script.Parent (Part)",
      "[Simulator]: Dropper spawned Ore (Value=20)",
      "[Simulator]: Collision: Workspace.Collector <-> Workspace.Ores.Ore_21",
      "[TycoonCollector]: Ore detected. CoinValue attribute = 20",
      "[TycoonCollector]: Calculated payout with multiplier: 20 * 1.5 = 30",
      "[TycoonCollector]: Incrementing Player_01's leaderboard balance by $30",
      "[TycoonCollector]: Safely garbage-collected Workspace.Ores.Ore_21",
      "[Console]: Simulation running at 60 FPS."
    ]
  }
};

function getCustomLuauScript(userPrompt: string) {
  const p = userPrompt.toLowerCase();
  if (p.includes('teleport') || p.includes('portal')) {
    return {
      name: "TeleportPad.lua",
      path: "Workspace/TeleportPad.lua",
      code: `-- ServerScript: TeleportPad.lua
-- Instantly teleports players between pads when touched

local Workspace = game:GetService("Workspace")
local Players = game:GetService("Players")

local padA = script.Parent
local padB = Workspace:FindFirstChild("TeleportPadB")
local COOLDOWN = 2

local lastTeleport = 0

padA.Touched:Connect(function(otherPart)
    local character = otherPart.Parent
    local humanoid = character:FindFirstChildOfClass("Humanoid")
    local rootPart = character:FindFirstChild("HumanoidRootPart")
    
    if humanoid and rootPart and padB and (tick() - lastTeleport > COOLDOWN) then
        lastTeleport = tick()
        print("Teleporting " .. character.Name .. " to Pad B")
        
        -- Offset position to prevent recursive teleportation loop
        rootPart.CFrame = padB.CFrame * CFrame.new(0, 3, 0)
    end
end)`,
      docs: "Handles spatial teleportation transitions. Creates an event listener on Pad A's physique. When players step on the surface, it queries their RootPart and transforms its CFrame translation directly to the target Pad B coordinates, adding a buffer offset and cooldown lock to prevent instant bouncing.",
      simLogs: [
        "[TeleportPad]: Spatial Pad connected on server boot.",
        "[Simulator]: Collision detected: Workspace.TeleportPadA <-> Character.HumanoidRootPart",
        "[TeleportPad]: cooldown status verified. Time elapsed = 5.2s (Ready)",
        "[TeleportPad]: Modifying HumanoidRootPart CFrame matrix to TeleportPadB + Offset(0, 3, 0)",
        "[Simulator]: Player teleported successfully.",
        "[TeleportPad]: Cooldown activated for 2 seconds."
      ]
    };
  } else if (p.includes('pet') || p.includes('follow')) {
    return {
      name: "PetFollow.lua",
      path: "StarterPlayer/StarterPlayerScripts/PetFollow.lua",
      code: `-- LocalScript: PetFollow.lua
-- Makes equipped pets follow players smoothly using physics interpolation

local RunService = game:GetService("RunService")
local Players = game:GetService("Players")

local player = Players.LocalPlayer
local character = player.Character or player.CharacterAdded:Wait()
local rootPart = character:WaitForChild("HumanoidRootPart")

-- Active Pet object definition
local pet = workspace:WaitForChild("EquippedPets"):FindFirstChild(player.Name .. "_Pet")
local hoverHeight = 2.5
local damping = 0.15

RunService.RenderStepped:Connect(function()
    if pet and rootPart then
        -- Calculate target offset (behind and to the right of the character)
        local targetCFrame = rootPart.CFrame * CFrame.new(2.5, hoverHeight, 4)
        
        -- Smoothly interpolate pet position and rotation
        pet.CFrame = pet.CFrame:Lerp(targetCFrame, damping)
    end
end)`,
      docs: "Processes local frame updates via RenderStepped pipeline. Obtains the local player character coordinates, and calculates a floating offset behind the user. Applies a smooth Linear Interpolation (Lerp) to slide the pet model into position dynamically every frame for butter-smooth visual responsiveness.",
      simLogs: [
        "[PetFollow]: RenderStepped thread spawned.",
        "[PetFollow]: Found equipped pet: Player_Pet",
        "[Simulator]: Character moving at walkspeed = 16.",
        "[PetFollow]: Recalculating offset matrix vector.",
        "[PetFollow]: Interpolated pet position towards RootPart with damping index 0.15.",
        "[Console]: Render loop stable at 144Hz."
      ]
    };
  } else if (p.includes('sword') || p.includes('weapon') || p.includes('gun') || p.includes('damage')) {
    return {
      name: "WeaponHandler.lua",
      path: "ServerScriptService/WeaponHandler.lua",
      code: `-- ServerScript: WeaponHandler.lua
-- Manages server-side damage registration and hitbox verification

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players = game:GetService("Players")

local DamageRemote = Instance.new("RemoteEvent")
DamageRemote.Name = "DamageRemote"
DamageRemote.Parent = ReplicatedStorage

local BASE_DAMAGE = 25
local HIT_RANGE = 8

DamageRemote.OnServerEvent:Connect(function(player, targetCharacter)
    local attackerChar = player.Character
    if attackerChar and targetCharacter then
        local attackerRoot = attackerChar:FindFirstChild("HumanoidRootPart")
        local targetRoot = targetCharacter:FindFirstChild("HumanoidRootPart")
        local targetHumanoid = targetCharacter:FindFirstChildOfClass("Humanoid")
        
        if attackerRoot and targetRoot and targetHumanoid then
            -- Verify attack range on server (Anti-Cheat check)
            local distance = (attackerRoot.Position - targetRoot.Position).Magnitude
            if distance <= HIT_RANGE then
                targetHumanoid:TakeDamage(BASE_DAMAGE)
                print(player.Name .. " struck " .. targetCharacter.Name .. " for " .. BASE_DAMAGE .. " HP")
            else
                warn("Attack rejected: Out of range! Range = " .. math.floor(distance))
            end
        end
    end
end)`,
      docs: "Implements secure client-server communication via Roblox RemoteEvents. Receives strike payloads on the server. Checks coordinates of both characters to verify distance under 8 studs as a security guard, then invokes `.TakeDamage` on target humanoids.",
      simLogs: [
        "[ReplicatedStorage]: Created RemoteEvent: DamageRemote",
        "[WeaponHandler]: RemoteEvent listening for clients...",
        "[Simulator]: Player_A fired DamageRemote on Player_B",
        "[WeaponHandler]: Attacker / Target validation complete.",
        "[WeaponHandler]: Anti-cheat range checks: Attacker-Target Distance = 4.2 studs (Valid)",
        "[WeaponHandler]: Player_B humanoid injured for 25 damage.",
        "[Console]: Health sync completed."
      ]
    };
  } else {
    const capitalizedPrompt = userPrompt.charAt(0).toUpperCase() + userPrompt.slice(1);
    const cleanedName = userPrompt.replace(/[^a-zA-Z]/g, '') || 'CustomScript';
    return {
      name: `${cleanedName}.lua`,
      path: `ServerScriptService/${cleanedName}.lua`,
      code: `-- ServerScript: ${cleanedName}.lua
-- Generated automatically by Synara AI
-- Prompt: "${capitalizedPrompt}"

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

print("[Synara Engine]: Running generated Luau modules...")

local function onActivation(player)
    print("Synara Script activated by: " .. player.Name)
    
    -- Custom logic block based on: "${capitalizedPrompt}"
    local folder = Instance.new("Folder")
    folder.Name = "${cleanedName}Container"
    folder.Parent = player
    
    local flag = Instance.new("BoolValue")
    flag.Name = "IsActive"
    flag.Value = true
    flag.Parent = folder
end

Players.PlayerAdded:Connect(onActivation)`,
      docs: "An AI-synthesized Roblox Server script generated custom-tailored for: " + capitalizedPrompt + ". Initializes player joins on ServerScriptService, instantiates active metadata attributes into their directory tree, and verifies in-game values successfully.",
      simLogs: [
        `[Synara AI]: Synthesizing custom Luau script for prompt: "${capitalizedPrompt}"`,
        `[${cleanedName}]: Compiling Luau source code files...`,
        `[${cleanedName}]: Initializing script hook in ServerScriptService...`,
        `[Simulator]: Simulating player join...`,
        `[${cleanedName}]: onActivation fired for Player_01. Instantiated data flag.`,
        `[Console]: Execution loop active.`
      ]
    };
  }
}

export default function App() {
  const [activePlan, setActivePlan] = React.useState<'starter' | 'builder' | 'developer'>('builder');

  // Interactive AI Playground States
  const [promptText, setPromptText] = React.useState('');
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [generationStep, setGenerationStep] = React.useState('');
  const [isSimulating, setIsSimulating] = React.useState(false);
  
  // Custom workspace files state
  const [selectedFile, setSelectedFile] = React.useState('StarterPlayer/StarterPlayerScripts/DoubleJump.lua');
  const [currentFiles, setCurrentFiles] = React.useState<Record<string, { name: string; type: string; code: string }>>({
    'StarterPlayer/StarterPlayerScripts/DoubleJump.lua': {
      name: 'DoubleJump.lua',
      type: 'local',
      code: `-- LocalScript: DoubleJump.lua
-- Enables double jump mechanics for players

local Players = game:GetService("Players")
local UserInputService = game:GetService("UserInputService")

local player = Players.LocalPlayer
local character = player.Character or player.CharacterAdded:Wait()
local humanoid = character:WaitForChild("Humanoid")

local canDoubleJump = false
local hasDoubleJumped = false
local DOUBLE_JUMP_POWER = 50

humanoid.StateChanged:Connect(function(oldState, newState)
    if newState == Enum.HumanoidStateType.Landed then
        canDoubleJump = false
        hasDoubleJumped = false
    elseif newState == Enum.HumanoidStateType.Freefall then
        task.wait(0.1) -- delay before allowing double jump
        canDoubleJump = true
    end
end)

UserInputService.JumpRequest:Connect(function()
    if canDoubleJump and not hasDoubleJumped then
        hasDoubleJumped = true
        canDoubleJump = false
        
        -- Apply jump force
        humanoid:ChangeState(Enum.HumanoidStateType.Jumping)
        character.PrimaryPart.AssemblyLinearVelocity = Vector3.new(
            character.PrimaryPart.AssemblyLinearVelocity.X,
            DOUBLE_JUMP_POWER,
            character.PrimaryPart.AssemblyLinearVelocity.Z
        )
    end
end)`
    }
  });

  const [docsText, setDocsText] = React.useState('This script handles player movement actions on the client. It listens to state transitions of the Roblox Humanoid. When the player enters a \'Freefall\' state (falling after a jump), it unlocks a double jump opportunity. If a jump request is initiated while falling, it overrides the character\'s vertical velocity to launch them upward with custom double-jump forces.');

  const [consoleOutput, setConsoleOutput] = React.useState<string[]>([
    '[Synara AI Studio]: Roblox Engine connection established (v1.4.2)',
    '[Synara AI Studio]: Hot Reloading activated.',
    '[Console]: Workspace loaded with 1 active script.',
    '[Console]: Type a prompt or click a quick suggestion below to generate Roblox code!'
  ]);

  const [copiedFile, setCopiedFile] = React.useState(false);
  const [activeWorkspaceTab, setActiveWorkspaceTab] = React.useState<'editor' | 'docs'>('editor');
  
  // Folders tree expanded state
  const [openFolders, setOpenFolders] = React.useState<Record<string, boolean>>({
    'Workspace': false,
    'ServerScriptService': false,
    'StarterPlayer': true,
    'StarterPlayer/StarterPlayerScripts': true
  });

  const handleGenerate = async (explicitPrompt?: string) => {
    const targetPrompt = explicitPrompt || promptText;
    if (!targetPrompt.trim() || isGenerating) return;

    if (!explicitPrompt) {
      setPromptText(targetPrompt);
    }
    
    setIsGenerating(true);
    setIsSimulating(false);
    
    const steps = [
      "Analyzing Roblox engine syntax rules...",
      "Identifying target execution context (Server vs Client)...",
      "Constructing optimal Luau Abstract Syntax Tree (AST)...",
      "Applying standard optimization routines...",
      "Finalizing Luau script compilation..."
    ];

    for (let i = 0; i < steps.length; i++) {
      setGenerationStep(steps[i]);
      await new Promise(resolve => setTimeout(resolve, 550));
    }

    const promptLower = targetPrompt.toLowerCase();
    let selectedPresetKey: 'doubleJump' | 'dayNight' | 'coinLeaderboard' | 'killBricks' | 'tycoonCollector' | null = null;

    if (promptLower.includes('jump')) {
      selectedPresetKey = 'doubleJump';
    } else if (promptLower.includes('day') || promptLower.includes('night') || promptLower.includes('time') || promptLower.includes('cycle')) {
      selectedPresetKey = 'dayNight';
    } else if (promptLower.includes('coin') || promptLower.includes('lead') || promptLower.includes('score')) {
      selectedPresetKey = 'coinLeaderboard';
    } else if (promptLower.includes('kill') || promptLower.includes('lava') || promptLower.includes('obstacle') || promptLower.includes('hazard')) {
      selectedPresetKey = 'killBricks';
    } else if (promptLower.includes('tycoon') || promptLower.includes('collect') || promptLower.includes('ore')) {
      selectedPresetKey = 'tycoonCollector';
    }

    if (selectedPresetKey) {
      const preset = presets[selectedPresetKey];
      setCurrentFiles(preset.files);
      setSelectedFile(preset.primary);
      setDocsText(preset.docs);
      
      const parts = preset.primary.split('/');
      if (parts.length > 1) {
        const foldersToExpand: Record<string, boolean> = { ...openFolders };
        let currentPath = '';
        for (let j = 0; j < parts.length - 1; j++) {
          currentPath = currentPath ? `${currentPath}/${parts[j]}` : parts[j];
          foldersToExpand[currentPath] = true;
        }
        setOpenFolders(foldersToExpand);
      }

      setConsoleOutput([
        `[Synara Studio]: Generated files matching prompt: "${targetPrompt}"`,
        `[Synara Studio]: Created ${preset.primary}`,
        `[Roblox Console]: Ready to run simulation.`
      ]);
    } else {
      const custom = getCustomLuauScript(targetPrompt);
      const newFiles = {
        [custom.path]: {
          name: custom.name,
          type: custom.path.includes('StarterPlayer') ? 'local' : 'server',
          code: custom.code
        }
      };
      setCurrentFiles(newFiles);
      setSelectedFile(custom.path);
      setDocsText(custom.docs);

      const parts = custom.path.split('/');
      if (parts.length > 1) {
        const foldersToExpand: Record<string, boolean> = { ...openFolders };
        let currentPath = '';
        for (let j = 0; j < parts.length - 1; j++) {
          currentPath = currentPath ? `${currentPath}/${parts[j]}` : parts[j];
          foldersToExpand[currentPath] = true;
        }
        setOpenFolders(foldersToExpand);
      }

      setConsoleOutput([
        `[Synara Studio]: Custom AI module generated for: "${targetPrompt}"`,
        `[Synara Studio]: Created ${custom.path}`,
        `[Console]: Compilation complete. Execution pipeline established.`
      ]);
    }

    setIsGenerating(false);
  };

  const handleRunSimulation = async () => {
    if (isSimulating || isGenerating) return;
    setIsSimulating(true);

    const promptLower = promptText.toLowerCase() || 'double jump';
    let logs: string[] = [];

    if (promptLower.includes('jump')) {
      logs = presets.doubleJump.simLogs;
    } else if (promptLower.includes('day') || promptLower.includes('night') || promptLower.includes('time') || promptLower.includes('cycle')) {
      logs = presets.dayNight.simLogs;
    } else if (promptLower.includes('coin') || promptLower.includes('lead') || promptLower.includes('score')) {
      logs = presets.coinLeaderboard.simLogs;
    } else if (promptLower.includes('kill') || promptLower.includes('lava') || promptLower.includes('obstacle') || promptLower.includes('hazard')) {
      logs = presets.killBricks.simLogs;
    } else if (promptLower.includes('tycoon') || promptLower.includes('collect') || promptLower.includes('ore')) {
      logs = presets.tycoonCollector.simLogs;
    } else {
      if (promptLower.includes('teleport')) {
        const custom = getCustomLuauScript(promptLower);
        logs = custom.simLogs;
      } else if (promptLower.includes('pet')) {
        const custom = getCustomLuauScript(promptLower);
        logs = custom.simLogs;
      } else if (promptLower.includes('sword') || promptLower.includes('weapon')) {
        const custom = getCustomLuauScript(promptLower);
        logs = custom.simLogs;
      } else {
        logs = [
          `[Simulator]: Booting custom simulation instance...`,
          `[Console]: Player_01 joined.`,
          `[Console]: Connected custom module event listeners.`,
          `[Simulator]: Simulating in-game behaviors...`,
          `[Console]: Custom flag 'IsActive' read successfully.`,
          `[Console]: Code executed with zero errors.`
        ];
      }
    }

    setConsoleOutput([`[Simulator]: Launching virtual server...`]);
    for (let i = 0; i < logs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 350));
      setConsoleOutput(prev => [...prev, logs[i]]);
    }

    setIsSimulating(false);
  };

  const planDetails = {
    starter: {
      name: 'Starter',
      price: '$2.50',
      period: 'mo',
      features: [
        'Gemini models acces',
        'Easy to plugin',
        'Beatiful interface',
        '5 Credits monthly'
      ],
      cta: 'Subscribe to Starter'
    },
    builder: {
      name: 'Builder',
      price: '$5.00',
      period: 'mo',
      features: [
        'Gemini + Claude models acces',
        'Better plugin',
        'More features',
        '15 Credits monthly',
        'Synara Agent included'
      ],
      cta: 'Subscribe to Builder'
    },
    developer: {
      name: 'Developer',
      price: '$12.50',
      period: 'mo',
      features: [
        'Gemini + Claude models acces',
        'No delay plugin',
        'Skills included',
        '50 Credits monthly',
        'Synara Agents included'
      ],
      cta: 'Subscribe to Developer'
    }
  };

  return (
    <div 
      id="sky-canvas"
      className="relative w-screen h-screen overflow-hidden select-none cursor-default bg-[#033fa6]"
    >
      {/* Background Atmosphere (Exact replica of original sky layout) */}
      <div 
        id="sky-base-gradient"
        className="absolute inset-0 bg-gradient-to-b from-[#033fa6] via-[#1c7bf3] via-70% to-[#9ee2ff]"
      />

      {/* Ambient Sun Layer */}
      <div 
        id="sky-ambient-sun"
        className="absolute inset-0 pointer-events-none mix-blend-screen opacity-70 animate-[pulse_8s_ease-in-out_infinite]"
        style={{
          background: 'radial-gradient(circle 50vw at 75% 25%, rgba(214, 243, 255, 0.45) 0%, rgba(32, 128, 244, 0.1) 60%, transparent 100%)'
        }}
      />

      {/* Horizon glow */}
      <div 
        id="sky-horizon-glow"
        className="absolute bottom-0 left-0 right-0 h-[35vh] pointer-events-none mix-blend-overlay opacity-30"
        style={{
          background: 'linear-gradient(to top, rgba(255, 255, 255, 0.5) 0%, rgba(158, 226, 255, 0) 100%)'
        }}
      />

      {/* Primary Scrollable View Wrapper - Keeps background fixed, allowing beautiful natural scroll */}
      <div className="absolute inset-0 overflow-y-auto scrollbar-none flex flex-col justify-between">
        
        {/* Navigation & Header Section */}
        <div>
          <motion.header 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-30"
          >
            {/* Top Left Brand */}
            <h1 className="text-3xl font-sans font-bold tracking-tight text-white/95 select-text drop-shadow-[0_4px_12px_rgba(3,63,166,0.25)]">
              synara
            </h1>

            {/* Top Middle Links */}
            <div className="hidden md:flex items-center gap-8 lg:gap-12">
              {['Features', 'FAQ', 'Pricing'].map((tab) => (
                <button
                  key={tab}
                  className="text-white/75 hover:text-white font-sans text-[15px] font-medium tracking-wide transition-colors duration-200 cursor-pointer"
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Top Right CTA */}
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white text-[#033fa6] hover:text-[#022f7d] hover:bg-white/95 font-sans font-semibold text-sm px-5 py-2.5 rounded-full shadow-[0_4px_15px_rgba(3,63,166,0.15)] transition-all duration-200 cursor-pointer"
            >
              Get Started
            </motion.button>
          </motion.header>

          {/* Hero Slogan Section */}
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-center px-6 mt-16 md:mt-24 max-w-4xl mx-auto relative z-20"
          >
            <h2 className="text-5xl sm:text-6xl md:text-[80px] leading-[1.05] font-bold tracking-tight text-white flex flex-col items-center">
              <span className="font-sans font-bold block select-text">Think less.</span>
              <span className="font-serif italic font-medium block mt-1 tracking-tight select-text text-slate-100">
                Build more.
              </span>
            </h2>

            <p className="text-base sm:text-lg md:text-xl text-white/85 leading-relaxed max-w-2xl mx-auto mt-8 select-text">
              Generate Roblox scripts, game systems, UI, and mechanics from simple prompts. Your AI assistant writes clean Luau code instantly, so you can spend less time coding and more time creating.
            </p>
          </motion.section>
        </div>

        {/* Clean, Massive Glass Square extending downwards (2.5x times the original length) */}
        {/* Adds white light outline effect via brilliant edge borders and inner shadow */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-5xl mx-auto px-4 md:px-8 mt-16 mb-20 relative z-20"
        >
          <div 
            id="glowing-glass-square"
            className="w-full min-h-[160px] md:min-h-[200px] rounded-[36px] md:rounded-[48px] bg-white/[0.03] backdrop-blur-3xl border border-white/25 shadow-[0_0_45px_rgba(255,255,255,0.16),inset_0_1px_3px_rgba(255,255,255,0.45)] relative overflow-hidden transition-all duration-300 p-6 md:p-8 flex flex-col justify-center"
          >
            {/* Subtle internal glossy sheen gradient highlight to emphasize the top light catch */}
            <div className="absolute inset-0 rounded-[35px] md:rounded-[47px] bg-gradient-to-b from-white/[0.08] to-transparent pointer-events-none" />
            
            {/* Ambient inner soft lighting flare to enhance visual depth */}
            <div className="absolute top-0 left-1/4 right-1/4 h-[300px] bg-gradient-to-b from-white/[0.03] to-transparent blur-3xl pointer-events-none" />

            {/* The Prompt Input Container - EXACT replica of the reference design */}
            <div className="w-full relative z-30">
              <div className="w-full bg-[#f1f3f5] rounded-[24px] md:rounded-[28px] p-4 md:p-5 shadow-[0_12px_36px_rgba(0,0,0,0.15)] border border-neutral-200/50 flex flex-col md:flex-row items-center justify-between gap-3 relative">
                <textarea
                  rows={1}
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                    }
                  }}
                  placeholder="Make a game where..."
                  className="w-full bg-transparent resize-none border-0 focus:ring-0 focus:outline-none text-[#2d3748] placeholder-neutral-500 font-medium text-[16px] py-1 px-2 leading-relaxed"
                />
                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <button
                    onClick={() => {}}
                    className="bg-white text-neutral-800 hover:bg-neutral-50 active:scale-[0.98] transition-all duration-200 px-6 py-3 rounded-full font-bold text-[14px] flex items-center gap-2 shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-neutral-200/50 cursor-pointer"
                  >
                    <span>Generate</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Elegant, subtle status indicator during generation */}
            {isGenerating && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-semibold text-white/60 font-mono tracking-wider animate-pulse flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-ping" />
                <span>{generationStep || "Compiling system..."}</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Secondary Showcase Hero (Exactly matching second reference image layout) */}
        <motion.div 
          id="secondary-hero-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center px-6 mb-28 max-w-4xl mx-auto relative z-20 flex flex-col items-center"
        >
          <h3 className="text-4xl sm:text-5xl md:text-[64px] leading-[1.1] font-sans font-bold tracking-tight text-white flex flex-col items-center select-text">
            <span>Best AI models,</span>
            <span>whenever you need them</span>
          </h3>

          <p className="text-base sm:text-lg md:text-[19px] text-white/80 leading-relaxed max-w-2xl mx-auto mt-6 select-text font-normal">
            Access the latest AI models in one place. Switch between models instantly to write better code, solve problems faster, and build Roblox games without interrupting your workflow.
          </p>

          <div className="w-full max-w-2xl flex justify-center items-center gap-4 mt-8">
            {/* Orange Icon */}
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="w-16 h-16 rounded-[20px] bg-[#d66b44] flex items-center justify-center shadow-[0_8px_24px_rgba(214,107,68,0.3)] cursor-pointer"
            >
              <svg 
                viewBox="0 0 100 100" 
                className="w-11 h-11 text-[#fcf3ea]"
                fill="currentColor"
              >
                {/* Rounded central core */}
                <circle cx="50" cy="50" r="10" />
                
                {/* 12 hand-drawn-like thick rays radiating from center with blunt tips */}
                <path d="M 46,45 L 42,16 C 42,14 47,13 48,16 L 49,45 Z" />
                <path d="M 50,45 L 56,17 C 58,16 62,18 60,21 L 52,46 Z" />
                <path d="M 52,47 L 76,28 C 78,27 81,30 79,33 L 53,49 Z" />
                <path d="M 54,49 L 85,39 C 87,39 88,43 86,45 L 54,50 Z" />
                <path d="M 54,51 L 86,55 C 87,57 86,61 83,61 L 53,52 Z" />
                <path d="M 52,52 L 76,71 C 77,73 74,76 71,74 L 51,53 Z" />
                <path d="M 51,53 L 59,81 C 59,83 55,84 54,82 L 50,54 Z" />
                <path d="M 49,54 L 43,81 C 42,83 38,82 39,79 L 48,53 Z" />
                <path d="M 48,52 L 27,69 C 25,71 22,68 24,65 L 47,51 Z" />
                <path d="M 46,51 L 15,55 C 13,55 13,51 15,49 L 46,50 Z" />
                <path d="M 46,49 L 19,34 C 18,32 21,29 23,31 L 47,48 Z" />
                <path d="M 47,47 L 31,23 C 30,21 34,19 36,21 L 48,46 Z" />
              </svg>
            </motion.div>

            {/* White Gemini Icon with exact same size and roundness */}
            <motion.div 
              whileHover={{ scale: 1.1, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="w-16 h-16 rounded-[20px] bg-[#ffffff] flex items-center justify-center shadow-[0_8px_24px_rgba(255,255,255,0.15)] cursor-pointer overflow-hidden p-2.5"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <clipPath id="star-clip">
                  <path d="M 50,3 Q 50,50 97,50 Q 50,50 50,97 Q 50,50 3,50 Q 50,50 50,3 Z" />
                </clipPath>
                <foreignObject x="0" y="0" width="100" height="100" clipPath="url(#star-clip)">
                  <div 
                    style={{
                      width: '100%',
                      height: '100%',
                      background: 'conic-gradient(from 180deg, #ef4444, #eab308, #10b981, #3b82f6, #ef4444)'
                    }} 
                  />
                </foreignObject>
              </svg>
            </motion.div>
          </div>

          {/* Pricing Header section styled matching the bold, clean display typography of the reference image */}
          <div className="mt-24 flex flex-col items-center text-center w-full">
            <motion.h4 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-[76px] leading-[1.05] font-sans font-bold tracking-tight text-white select-text"
            >
              <span className="block">One subscription.</span>
              <span className="block mt-1">Endless building.</span>
            </motion.h4>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 text-base sm:text-lg md:text-[20px] text-white/80 max-w-xl leading-relaxed select-text font-normal"
            >
              Choose the plan that's right for you. Pay monthly or yearly, then start creating with AI in seconds.
            </motion.p>

            {/* Interactive Pricing Card (styled matching the reference image) */}
            <motion.div 
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 w-full max-w-[420px] bg-[#f8f9fa] rounded-[38px] p-8 shadow-[0_24px_50px_rgba(0,0,0,0.2)] border border-white/20 flex flex-col text-center relative z-20"
            >
              {/* Tab Toggler with sliding background pill */}
              <div className="w-full bg-[#e9ecef] p-1.5 rounded-[22px] flex items-center justify-between mb-8 relative">
                {(['starter', 'builder', 'developer'] as const).map((plan) => (
                  <button
                    key={plan}
                    onClick={() => setActivePlan(plan)}
                    className={`flex-1 py-3 text-[14px] font-semibold rounded-[16px] cursor-pointer relative transition-colors duration-300 z-10 ${
                      activePlan === plan
                        ? 'text-[#ffffff]'
                        : 'text-[#495057] hover:text-[#000000]'
                    }`}
                  >
                    <span className="relative z-10">
                      {plan === 'starter' ? 'Starter' : plan === 'builder' ? 'Builder' : 'Developer'}
                    </span>
                    {activePlan === plan && (
                      <motion.div
                        layoutId="activePlanIndicator"
                        className="absolute inset-0 bg-[#000000] rounded-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Animate Core Card Details upon active tab updates */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlan}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col flex-1"
                >
                  {/* Price Display */}
                  <div className="flex items-baseline justify-center mb-10 select-text">
                    <span className="text-6xl sm:text-[70px] font-sans font-extrabold tracking-tight text-[#000000]">
                      {planDetails[activePlan].price}
                    </span>
                    <span className="text-xl sm:text-2xl font-medium text-neutral-500 ml-1">
                      /{planDetails[activePlan].period}
                    </span>
                  </div>

                  {/* Dynamic Feature List */}
                  <div className="flex-1 flex flex-col justify-start mb-10 text-left select-text">
                    <ul className="space-y-4 max-w-[320px] mx-auto w-full">
                      {planDetails[activePlan].features.map((feature, i) => (
                        <motion.li 
                          key={i}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05, duration: 0.3, ease: "easeOut" }}
                          className="flex items-start gap-4 text-[16px] font-medium text-neutral-700 leading-snug"
                        >
                          <svg className="w-6 h-6 text-neutral-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" className="opacity-35" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 12.5l2.5 2.5 5-5" />
                          </svg>
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom CTA Button with hover / tap motion scaling */}
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="w-full bg-[#000000] text-[#ffffff] hover:bg-neutral-900 py-4 rounded-[20px] font-bold text-[16px] tracking-wide shadow-[0_8px_20px_rgba(0,0,0,0.1)] cursor-pointer"
                  >
                    {planDetails[activePlan].cta}
                  </motion.button>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>

        {/* Humble, visually polished page footer */}
        <footer className="text-center pb-6 text-white/30 text-[11px] font-sans">
          <span>© 2026 Synara Technology Group. All rights reserved.</span>
        </footer>

      </div>
    </div>
  );
}
