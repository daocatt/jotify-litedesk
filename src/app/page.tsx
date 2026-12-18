'use client'

import React, { useState, useEffect } from 'react'
import AppFolder from '@/components/AppFolder'
import { Rocket } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import siteConfig from '../config/siteConfig.json'

const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`

export default function BioPage() {
  const currentYear = new Date().getFullYear().toString()
  const copyrightText = siteConfig.site.copyright.replace('{year}', currentYear)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading for loading animation
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1200)
    return () => clearTimeout(timer)
  }, [])

  // Stagger animation container
  const listContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  // Individual item animation
  const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring' as const, stiffness: 180, damping: 20 }
    }
  }

  return (
    <div
      className="min-h-dvh flex flex-col relative overflow-hidden"
      style={{
        backgroundColor: '#f5f0e8',
        backgroundImage: [
          NOISE,
          'radial-gradient(circle at 20% 80%, rgba(200,132,60,0.06) 0%, transparent 50%)',
          'radial-gradient(circle at 80% 20%, rgba(90,122,90,0.05) 0%, transparent 50%)',
        ].join(', '),
      }}
    >
      {/* 1. Page Boot Loader Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f5f0e8] pointer-events-auto"
            style={{ backgroundImage: NOISE }}
          >
            {/* Pulsating Logo Wrapper */}
            <motion.div
              animate={{ 
                scale: [1, 1.08, 1],
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="w-16 h-16 flex items-center justify-center mb-4"
            >
              {siteConfig.site.logoSvg ? (
                <div 
                  dangerouslySetInnerHTML={{ __html: siteConfig.site.logoSvg }} 
                  className="w-full h-full [&>svg]:w-full [&>svg]:h-full [&>svg]:object-contain"
                />
              ) : (
                <img src={siteConfig.site.favicon || '/fav.svg'} alt="logo" width={64} height={64} className="w-full h-full object-contain" />
              )}
            </motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[#6b5c45] font-semibold text-xs tracking-widest uppercase"
            >
              {siteConfig.site.loadingText}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main Desktop Content */}
      <motion.div
        variants={listContainer}
        initial="hidden"
        animate={!isLoading ? "show" : "hidden"}
        className="flex-1 flex flex-col w-full"
      >
        {/* Header */}
        <motion.header 
          variants={itemAnimation}
          className="relative z-10 flex justify-between items-center p-6 md:px-12"
        >
          <div className="flex items-center gap-3">
            {siteConfig.site.logoSvg ? (
              <div 
                dangerouslySetInnerHTML={{ __html: siteConfig.site.logoSvg }} 
                className="w-12 h-12 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:object-contain"
              />
            ) : (
              <img src={siteConfig.site.favicon || '/fav.svg'} alt="logo" width={48} height={48} className="w-12 h-12 object-contain" />
            )}
          </div>
        </motion.header>

        {/* Main Content */}
        <motion.main 
          variants={itemAnimation}
          className="flex-1 w-full flex items-center justify-center p-8 content-center"
        >
          <div className={
            siteConfig.folders.length === 1
              ? "flex flex-wrap justify-center gap-6 md:gap-10"
              : siteConfig.folders.length <= 6
                ? "grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-10"
                : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-10 w-full max-w-6xl"
          }>
            {siteConfig.folders.map((folder) => (
              <AppFolder key={folder.id} folder={folder} />
            ))}
          </div>
        </motion.main>

        {/* Footer */}
        <motion.footer 
          variants={itemAnimation}
          className="relative z-10 py-8 text-center text-[11px] text-[#a89880] tracking-widest flex flex-col items-center"
        >
          <div className="flex flex-wrap justify-center gap-2 mb-3 px-4">
            {siteConfig.site.friendshipLinks && siteConfig.site.friendshipLinks.map((link, idx) => (
              <motion.a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/40 hover:bg-white/60 border border-[#d6cdc0] transition-all text-[10px] font-medium text-[#8c7e6a] hover:text-[#6b5c45] tracking-normal"
              >
                <Rocket className="w-3 h-3" />
                {link.title}
              </motion.a>
            ))}
          </div>
          <p>{copyrightText}</p>
        </motion.footer>
      </motion.div>
    </div>
  )
}
