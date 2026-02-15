"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Calendar, Shield, Link as LinkIcon, Bell, Zap } from "lucide-react"

const settingsSections = [
  {
    id: "profile",
    title: "Profile & Contact",
    icon: User,
    description: "Your name, contact info, and pickup area",
  },
  {
    id: "availability",
    title: "Availability Schedule",
    icon: Calendar,
    description: "Days and times you can collect & meet buyers",
  },
  {
    id: "safety",
    title: "Safety Preferences",
    icon: Shield,
    description: "Public locations, buyer ratings, and safety rules",
  },
  {
    id: "platforms",
    title: "Platform Connections",
    icon: LinkIcon,
    description: "Connect your eBay, Vinted, Facebook Marketplace accounts",
  },
  {
    id: "notifications",
    title: "Notifications",
    icon: Bell,
    description: "How and when you want to be notified",
  },
  {
    id: "automation",
    title: "Automation Control",
    icon: Zap,
    description: "Control auto-reply, auto-negotiate, and auto-source settings",
  },
]

export function SettingsPage() {
  return (
    <div className="container mx-auto px-4 pb-20 pt-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {settingsSections.map((section) => {
          const Icon = section.icon
          return (
            <Card key={section.id} className="cursor-pointer hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-primary" />
                  <CardTitle>{section.title}</CardTitle>
                </div>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Configure
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
