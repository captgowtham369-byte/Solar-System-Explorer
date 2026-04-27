import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

function PlanetCard({ planet }) {
  return (
    <Card className="flex flex-col h-full bg-[hsl(var(--card))] border-[hsl(var(--border))] overflow-hidden group hover:shadow-lg hover:shadow-[hsl(var(--cosmic-blue))]/20 transition-all duration-300">
      <div className="relative h-48 overflow-hidden shrink-0">
        <img
          src={planet.image}
          alt={`View of planet ${planet.name}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--card))] to-transparent opacity-60" />
        <div className="absolute bottom-4 left-4">
          <h3 className="font-space text-2xl font-bold text-[hsl(var(--foreground))] text-balance">
            {planet.name}
          </h3>
        </div>
      </div>
      
      <CardContent className="p-6 flex flex-col flex-grow">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-[hsl(var(--muted-foreground))] mb-1">
              DIAMETER
            </p>
            <p className="text-sm font-semibold text-[hsl(var(--foreground))]">
              {planet.diameter}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium tracking-wide text-[hsl(var(--muted-foreground))] mb-1">
              DISTANCE
            </p>
            <p className="text-sm font-semibold text-[hsl(var(--foreground))]">
              {planet.distance}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium tracking-wide text-[hsl(var(--muted-foreground))] mb-1">
              ORBIT PERIOD
            </p>
            <p className="text-sm font-semibold text-[hsl(var(--foreground))]">
              {planet.orbitPeriod}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium tracking-wide text-[hsl(var(--muted-foreground))] mb-1">
              TEMPERATURE
            </p>
            <p className="text-sm font-semibold text-[hsl(var(--foreground))]">
              {planet.temperature}
            </p>
          </div>
        </div>
        
        <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed mb-6 line-clamp-3">
          {planet.shortDescription}
        </p>
        
        <div className="mt-auto">
          <Link to={planet.path}>
            <Button className="w-full bg-[hsl(var(--cosmic-blue))] text-[hsl(var(--primary-foreground))] hover:bg-[hsl(var(--cosmic-blue))]/90 transition-all duration-200 active:scale-[0.98]">
              Learn More
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default PlanetCard;