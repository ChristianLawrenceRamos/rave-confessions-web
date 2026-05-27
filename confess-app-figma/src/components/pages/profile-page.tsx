import React, { useState } from 'react';
import { User, Settings, Shield, FileText, Trash2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { StreakPill } from '../streak-pill';
import { Avatar, AvatarFallback } from '../ui/avatar';

export function ProfilePage() {
  const [showDailyStreak, setShowDailyStreak] = useState(true);
  const [showPoopBadge, setShowPoopBadge] = useState(false);
  const [defaultScope, setDefaultScope] = useState<'inside' | 'outside'>('inside');

  return (
    <div className="space-y-4 pb-20 px-4 pt-4">
      {/* Profile Header */}
      <Card className="p-6">
        <div className="flex flex-col items-center text-center space-y-3">
          <Avatar className="h-20 w-20">
            <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
              🎭
            </AvatarFallback>
          </Avatar>
          <div>
            <h2>RaveMaster42</h2>
            <p className="text-sm text-muted-foreground">Anonymous Confessor</p>
          </div>
          <div className="flex items-center gap-2">
            <StreakPill type="daily" count={7} />
            <StreakPill type="poop" count={3} />
          </div>
        </div>
      </Card>

      {/* Customization */}
      <div className="space-y-3">
        <h3>Customization</h3>
        
        <Card className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm">Show Daily Streak 🔥</p>
              <p className="text-xs text-muted-foreground">Display on your posts</p>
            </div>
            <Switch
              checked={showDailyStreak}
              onCheckedChange={setShowDailyStreak}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm">Show Poop Badge 💩</p>
              <p className="text-xs text-muted-foreground">On Demon posts</p>
            </div>
            <Switch
              checked={showPoopBadge}
              onCheckedChange={setShowPoopBadge}
            />
          </div>

          <Separator />

          <div>
            <p className="text-sm mb-2">Default Venue Scope</p>
            <div className="flex gap-2">
              <Button
                variant={defaultScope === 'inside' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDefaultScope('inside')}
                className="flex-1"
              >
                Inside
              </Button>
              <Button
                variant={defaultScope === 'outside' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setDefaultScope('outside')}
                className="flex-1"
              >
                Outside
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Account & Safety */}
      <div className="space-y-3">
        <h3>Account & Safety</h3>
        
        <Card className="divide-y">
          <button className="w-full flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors">
            <Settings className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Notifications</span>
          </button>
          
          <button className="w-full flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors">
            <Shield className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Reported Posts</span>
          </button>
          
          <button className="w-full flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Terms & Privacy</span>
          </button>
          
          <button className="w-full flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors text-red-600">
            <Trash2 className="h-4 w-4" />
            <span className="text-sm">Delete Account</span>
          </button>
        </Card>
      </div>

      <p className="text-xs text-center text-muted-foreground pt-4">
        Heavy moderation enforced • No names, no doxxing, be kind
      </p>
    </div>
  );
}
