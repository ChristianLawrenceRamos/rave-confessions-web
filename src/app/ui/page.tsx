'use client';

import React from 'react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/primitives/Button';
import { Input } from '@/components/primitives/Input';
import { TextArea } from '@/components/primitives/TextArea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/primitives/Card';
import { Badge } from '@/components/primitives/Badge';
import { ConfessionCard } from '@/components/ConfessionCard';
import { ResultsMeterBar } from '@/components/ResultsMeterBar';
import { ResultsGauge } from '@/components/ResultsGauge';

export default function UIPage() {
  const mockConfession = {
    id: 'demo-1',
    text: 'This is a demo confession to showcase the UI components. It has a good mix of PLUR and Not-So votes to demonstrate the voting system.',
    votesPlur: 67,
    votesNotSo: 23,
    totalVotes: 90,
    status: 'PLUR' as const,
    featuredViral: true,
    featuredContent: false,
    createdAt: '2024-01-15T10:30:00Z',
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold gradient-text">
            UI Component Showcase
          </h1>
          <p className="text-textSecondary">
            Testing all the design tokens, primitives, and components
          </p>
        </div>

        {/* Design Tokens */}
        <Card>
          <CardHeader>
            <CardTitle>Design Tokens</CardTitle>
            <CardDescription>Color palette and design system tokens</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Colors */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Colors</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-plurPink rounded-lg mx-auto mb-2"></div>
                  <p className="text-sm text-textSecondary">plurPink</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-plurPurple rounded-lg mx-auto mb-2"></div>
                  <p className="text-sm text-textSecondary">plurPurple</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-notSoRed rounded-lg mx-auto mb-2"></div>
                  <p className="text-sm text-textSecondary">notSoRed</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-success rounded-lg mx-auto mb-2"></div>
                  <p className="text-sm text-textSecondary">success</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Buttons */}
        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>All button variants and sizes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Variants</h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="default">Default</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
                <Button variant="plur">PLUR</Button>
                <Button variant="notSo">Not-So</Button>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Sizes</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
                <Button size="icon">⚙️</Button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">States</h3>
              <div className="flex flex-wrap gap-4">
                <Button loading>Loading</Button>
                <Button disabled>Disabled</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Badges */}
        <Card>
          <CardHeader>
            <CardTitle>Badges</CardTitle>
            <CardDescription>Status indicators and labels</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="swing">Swing</Badge>
              <Badge variant="plur">PLUR</Badge>
              <Badge variant="notSo">Not-So</Badge>
              <Badge variant="featured">🔥 Featured</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Form Elements */}
        <Card>
          <CardHeader>
            <CardTitle>Form Elements</CardTitle>
            <CardDescription>Input fields and form controls</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              helperText="We'll never share your email"
            />
            
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              error="Password is required"
            />

            <TextArea
              label="Confession"
              placeholder="Share your rave experience..."
              maxLength={500}
              showCounter={true}
              helperText="Be honest and authentic"
            />
          </CardContent>
        </Card>

        {/* Results Meters */}
        <Card>
          <CardHeader>
            <CardTitle>Results Meters</CardTitle>
            <CardDescription>Voting visualization components</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Results Meter Bar</h3>
              <div className="space-y-4">
                <ResultsMeterBar
                  votesA={23}
                  votesB={67}
                  totalVotes={90}
                  size="md"
                />
                <ResultsMeterBar
                  votesA={88}
                  votesB={12}
                  totalVotes={100}
                  size="sm"
                />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Results Gauge</h3>
              <div className="flex justify-center">
                <ResultsGauge
                  votesPlur={67}
                  votesNotSo={23}
                  totalVotes={90}
                  size="lg"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Confession Card */}
        <Card>
          <CardHeader>
            <CardTitle>Confession Card</CardTitle>
            <CardDescription>Complete confession display component</CardDescription>
          </CardHeader>
          <CardContent>
            <ConfessionCard
              confession={{
                id: mockConfession.id,
                text: mockConfession.text,
                createdAt: mockConfession.createdAt,
                category: 'All',
                votes: { up: mockConfession.votesPlur, down: mockConfession.votesNotSo },
                reports: 0
              }}
              onVote={async (id, vote) => {
                console.log(`Voted ${vote} on confession ${id}`);
              }}
            />
          </CardContent>
        </Card>

        {/* Cards */}
        <Card>
          <CardHeader>
            <CardTitle>Card Variants</CardTitle>
            <CardDescription>Different card styles and layouts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card variant="default">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2">Default Card</h3>
                  <p className="text-sm text-textSecondary">Standard card with border</p>
                </CardContent>
              </Card>
              
              <Card variant="elevated">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2">Elevated Card</h3>
                  <p className="text-sm text-textSecondary">Card with shadow elevation</p>
                </CardContent>
              </Card>
              
              <Card variant="outlined">
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2">Outlined Card</h3>
                  <p className="text-sm text-textSecondary">Card with thick border</p>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
