"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const automationSettings = [
  {
    id: "auto_reply",
    title: "Auto-Reply",
    description: "Automatically respond to buyer messages",
    enabled: false,
  },
  {
    id: "auto_negotiate",
    title: "Auto-Negotiate",
    description: "Automatically accept/counter offers within your rules",
    enabled: false,
  },
  {
    id: "auto_source",
    title: "Auto-Source",
    description: "Automatically message sellers for free items",
    enabled: false,
  },
]

const safetySettings = [
  {
    id: "approval_required",
    title: "Require Approval",
    description: "Review all AI-generated messages before sending",
    enabled: true,
  },
  {
    id: "min_price_floor",
    title: "Minimum Price Floor",
    description: "Never accept offers below this amount",
    value: 10,
  },
  {
    id: "max_discount",
    title: "Max Discount %",
    description: "Maximum discount percentage to accept",
    value: 20,
  },
  {
    id: "max_distance",
    title: "Max Distance (km)",
    description: "Maximum distance for auto-sourcing",
    value: 10,
  },
]

export function AutomationControl() {
  const [settings, setSettings] = useState(automationSettings)
  const [safety, setSafety] = useState(safetySettings)

  const toggleSetting = (id: string) => {
    setSettings((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    )
  }

  return (
    <div className="container mx-auto px-4 pb-20 pt-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Automation Control</h1>
        <p className="text-muted-foreground mt-1">
          Configure your automation rules and safety settings
        </p>
      </div>

      {/* Automation Toggles */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Automation Features</CardTitle>
          <CardDescription>
            Enable or disable automated actions
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {settings.map((setting) => (
            <div
              key={setting.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div className="flex-1">
                <h3 className="font-semibold">{setting.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {setting.description}
                </p>
              </div>
              <Button
                variant={setting.enabled ? "default" : "outline"}
                onClick={() => toggleSetting(setting.id)}
              >
                {setting.enabled ? "Enabled" : "Disabled"}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Safety Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Safety & Limits</CardTitle>
          <CardDescription>
            Set boundaries and safety rules for automation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {safety.map((setting) => (
            <div
              key={setting.id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div className="flex-1">
                <h3 className="font-semibold">{setting.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {setting.description}
                </p>
              </div>
              {setting.enabled !== undefined ? (
                <Button
                  variant={setting.enabled ? "default" : "outline"}
                  onClick={() =>
                    setSafety((prev) =>
                      prev.map((s) =>
                        s.id === setting.id
                          ? { ...s, enabled: !s.enabled }
                          : s
                      )
                    )
                  }
                >
                  {setting.enabled ? "On" : "Off"}
                </Button>
              ) : (
                <input
                  type="number"
                  value={setting.value}
                  onChange={(e) =>
                    setSafety((prev) =>
                      prev.map((s) =>
                        s.id === setting.id
                          ? { ...s, value: parseFloat(e.target.value) }
                          : s
                      )
                    )
                  }
                  className="w-24 p-2 border rounded-lg"
                />
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="mt-6 flex justify-end">
        <Button>Save Settings</Button>
      </div>
    </div>
  )
}
