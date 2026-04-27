import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Planet3D from '@/components/Planet3D.jsx';

function PlanetPage({ planet, prevPlanet, nextPlanet }) {
  return (
    <div className="min-h-screen space-background">
      <Helmet>
        <title>{planet.name} - Solar System Explorer</title>
        <meta name="description" content={planet.description} />
      </Helmet>

      <Header />

      <main className="relative z-10 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8">
              <Link to="/" className="inline-flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--cosmic-blue))] transition-colors duration-200">
                <ArrowLeft className="w-4 h-4" />
                Back to Solar System
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h1 className="font-space text-5xl md:text-6xl font-bold text-[hsl(var(--foreground))] mb-4 text-balance" style={{ letterSpacing: '-0.02em' }}>
                  {planet.name}
                </h1>
                <p className="text-xl text-[hsl(var(--muted-foreground))] leading-relaxed max-w-prose">
                  {planet.tagline}
                </p>
              </div>

              <div className="flex justify-center">
                <Planet3D color={planet.color} size={280} />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              <Card className="bg-[hsl(var(--card))] border-[hsl(var(--border))] lg:col-span-2">
                <CardHeader>
                  <CardTitle className="font-space text-2xl text-[hsl(var(--foreground))]">Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[hsl(var(--card-foreground))] leading-relaxed">
                    {planet.description}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-[hsl(var(--card))] border-[hsl(var(--border))]">
                <CardHeader>
                  <CardTitle className="font-space text-2xl text-[hsl(var(--foreground))]">Key Facts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[hsl(var(--muted-foreground))] mb-1">DIAMETER</p>
                    <p className="text-sm font-semibold text-[hsl(var(--card-foreground))]">{planet.diameter}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[hsl(var(--muted-foreground))] mb-1">DISTANCE FROM SUN</p>
                    <p className="text-sm font-semibold text-[hsl(var(--card-foreground))]">{planet.distance}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[hsl(var(--muted-foreground))] mb-1">ORBITAL PERIOD</p>
                    <p className="text-sm font-semibold text-[hsl(var(--card-foreground))]">{planet.orbitPeriod}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[hsl(var(--muted-foreground))] mb-1">SURFACE TEMPERATURE</p>
                    <p className="text-sm font-semibold text-[hsl(var(--card-foreground))]">{planet.temperature}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[hsl(var(--muted-foreground))] mb-1">COMPOSITION</p>
                    <p className="text-sm font-semibold text-[hsl(var(--card-foreground))]">{planet.composition}</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              <Card className="bg-[hsl(var(--card))] border-[hsl(var(--border))]">
                <CardHeader>
                  <CardTitle className="font-space text-2xl text-[hsl(var(--foreground))]">Moons & Rings</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[hsl(var(--card-foreground))] leading-relaxed">
                    {planet.moonsInfo}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-[hsl(var(--card))] border-[hsl(var(--border))]">
                <CardHeader>
                  <CardTitle className="font-space text-2xl text-[hsl(var(--foreground))]">Exploration History</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[hsl(var(--card-foreground))] leading-relaxed">
                    {planet.exploration}
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="relative h-96 rounded-2xl overflow-hidden mb-12">
              <img
                src={planet.image}
                alt={planet.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--space-deep))] to-transparent" />
            </div>

            <div className="flex justify-between items-center">
              {prevPlanet ? (
                <Link to={prevPlanet.path}>
                  <Button variant="outline" className="border-[hsl(var(--border))] text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-all duration-200 active:scale-[0.98]">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    {prevPlanet.name}
                  </Button>
                </Link>
              ) : (
                <div />
              )}

              {nextPlanet ? (
                <Link to={nextPlanet.path}>
                  <Button variant="outline" className="border-[hsl(var(--border))] text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-all duration-200 active:scale-[0.98]">
                    {nextPlanet.name}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              ) : (
                <div />
              )}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default PlanetPage;