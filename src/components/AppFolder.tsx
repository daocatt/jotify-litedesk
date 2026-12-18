'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import {
    motion,
    AnimatePresence,
} from 'motion/react'

interface AppItem {
    id: string
    title: string
    quote: string
    icon: string
    url: string
    hideLabel?: boolean
}

interface FolderData {
    id: string
    title: string
    showTitle?: boolean
    apps: AppItem[]
}

interface AppFolderProps {
    folder: FolderData
}

const SPRING = { stiffness: 220, damping: 26, mass: 0.8 }

const CLOSED_W = 120
const CLOSED_H = 120

export default function AppFolder({ folder }: AppFolderProps) {
    const { title, apps } = folder
    const showTitle = folder.showTitle !== false
    const [isOpen, setIsOpen] = useState(false)
    const [selectedApp, setSelectedApp] = useState<AppItem | null>(null)

    // Dynamic viewport metrics for open state
    const [openW, setOpenW] = useState(480)
    const [openH, setOpenH] = useState(420)
    const [isMobile, setIsMobile] = useState(false)

    const folderRef = useRef<HTMLDivElement>(null)

    // Update dimensions dynamically based on browser width
    useEffect(() => {
        const handleResize = () => {
            const width = Math.min(480, window.innerWidth - 32)
            const height = window.innerWidth < 640 ? 380 : 420
            setOpenW(width)
            setOpenH(height)
            setIsMobile(window.innerWidth < 480)
        }
        
        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const handleOpen = () => {
        setIsOpen(true)
    }

    const handleClose = useCallback(() => {
        setIsOpen(false)
        setSelectedApp(null)
    }, [])

    useEffect(() => {
        const onOutside = (e: MouseEvent) => {
            if (isOpen && !selectedApp && folderRef.current && !folderRef.current.contains(e.target as Node)) {
                handleClose()
            }
        }
        document.addEventListener('mousedown', onOutside)
        return () => document.removeEventListener('mousedown', onOutside)
    }, [isOpen, selectedApp, handleClose])

    // Lock body scroll when a folder is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => {
            document.body.style.overflow = ''
        }
    }, [isOpen])

    const handleAppClick = (e: React.MouseEvent, app: AppItem) => {
        e.stopPropagation()
        setSelectedApp(app)
    }

    return (
        <>
            {/* 1. Grid Placeholder & Closed View */}
            <div className="relative flex flex-col items-center">
                {/* Closed Folder Icon */}
                <motion.div
                    layoutId={`folder-shell-${folder.id}`}
                    transition={{ type: 'spring', ...SPRING }}
                    onClick={handleOpen}
                    whileHover="hover"
                    whileTap={{ scale: 0.96 }}
                    variants={{
                        hover: {
                            scale: 1.05,
                            y: -4,
                            boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.7), 0 12px 36px rgba(44,36,22,0.16)',
                            transition: { type: 'spring', stiffness: 300, damping: 15 }
                        }
                    }}
                    className="relative cursor-pointer overflow-hidden bg-white/70 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6),_0_8px_32px_rgba(44,36,22,0.12)] flex flex-col justify-between"
                    style={{
                        width: CLOSED_W,
                        height: CLOSED_H,
                        borderRadius: 28,
                        visibility: isOpen ? 'hidden' : 'visible',
                    }}
                >
                    {/* Closed View: 2x2 Mini Icons */}
                    <div className="grid grid-cols-2 gap-2 p-3 w-full h-full pointer-events-none">
                        {apps.slice(0, 4).map((app, idx) => (
                            <motion.div
                                key={app.id}
                                variants={{
                                    hover: {
                                        scale: 1.08,
                                        y: idx < 2 ? -3 : 3,
                                        x: idx % 2 === 0 ? -3 : 3,
                                        transition: { type: 'spring', stiffness: 200, damping: 12 }
                                    }
                                }}
                                className="relative rounded-[10px] overflow-hidden bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)] aspect-square"
                            >
                                <img src={app.icon} alt={app.title} className="w-full h-full object-cover" />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Folder name below when closed */}
                {showTitle && (
                <AnimatePresence>
                    {!isOpen && (
                        <motion.p
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 4 }}
                            transition={{ duration: 0.2 }}
                            className="mt-4 text-sm font-semibold text-[#2c2416] tracking-wide cursor-pointer max-w-[120px] overflow-hidden text-ellipsis whitespace-nowrap text-center"
                            onClick={handleOpen}
                        >
                            {title}
                        </motion.p>
                    )}
                </AnimatePresence>
                )}
            </div>

            {/* 2. Expanded Folder Modal overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Frosted glassmorphism backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="fixed inset-0 z-40 bg-[#f5f0e8]/65 backdrop-blur-md WebkitBackdropFilter-blur-md cursor-pointer"
                            onClick={handleClose}
                        />

                        {/* Centered Title */}
                        {showTitle && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ type: 'spring', ...SPRING, delay: 0.05 }}
                            className="fixed top-20 left-0 right-0 z-50 text-center pointer-events-none"
                        >
                            <h1 className="text-3xl md:text-4xl font-extrabold text-[#2c2416] tracking-tight">
                                {title}
                            </h1>
                        </motion.div>
                        )}

                        {/* Centered Expanded Folder Modal */}
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                            <motion.div
                                ref={folderRef}
                                layoutId={`folder-shell-${folder.id}`}
                                transition={{ type: 'spring', ...SPRING }}
                                className="bg-white/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6),_0_12px_40px_rgba(44,36,22,0.15)] relative overflow-hidden pointer-events-auto"
                                style={{
                                    width: openW,
                                    height: openH,
                                    borderRadius: 36,
                                }}
                            >
                                {/* Grid of app icons inside the opened folder */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.2, delay: 0.1 }}
                                    className="t-scrollbar-hide"
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        display: 'grid',
                                        gridTemplateColumns: isMobile ? 'repeat(3, 1fr)' : 'repeat(4, 1fr)',
                                        gap: isMobile ? '24px 12px' : '36px 20px',
                                        padding: isMobile ? '48px 16px 24px' : '64px 32px 36px',
                                        alignContent: 'start',
                                        justifyItems: 'center',
                                        overflowY: 'auto',
                                    }}
                                >
                                    {apps.map((app) => (
                                        <div
                                            key={app.id}
                                            className="flex flex-col items-center cursor-pointer w-full max-w-[76px] sm:max-w-[104px]"
                                            onClick={(e) => handleAppClick(e, app)}
                                        >
                                            <motion.div
                                                className="relative overflow-hidden bg-white shadow-[0_2px_12px_rgba(0,0,0,0.09)] flex-shrink-0
                                                           w-16 h-16 rounded-[16px]
                                                           xs:w-20 xs:h-20 xs:rounded-[18px]
                                                           sm:w-[88px] sm:h-[88px] sm:rounded-[20px]"
                                                whileHover={{
                                                    scale: 1.06,
                                                    y: -5,
                                                    boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                                                    filter: 'brightness(1.04)',
                                                }}
                                                whileTap={{ scale: 0.94, filter: 'brightness(0.95)' }}
                                                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                                            >
                                                <img src={app.icon} alt={app.title} className="w-full h-full object-cover" />
                                            </motion.div>

                                            {!app.hideLabel && (
                                            <span
                                                style={{
                                                    marginTop: 7,
                                                    fontSize: isMobile ? 11 : 12,
                                                    fontWeight: 600,
                                                    color: '#2c2416',
                                                    textAlign: 'center',
                                                    width: '100%',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    whiteSpace: 'nowrap',
                                                    lineHeight: 1.3,
                                                }}
                                            >
                                                {app.title}
                                            </span>
                                            )}
                                        </div>
                                    ))}
                                </motion.div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>

            {/* Modal sticky note */}
            <AnimatePresence>
                {selectedApp && (
                    <motion.div
                        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/15"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedApp(null)}
                    >
                        <motion.div
                            className="relative bg-[#fdfaf2] w-[260px] h-[260px] md:w-[300px] md:h-[300px] shadow-[3px_6px_20px_rgba(0,0,0,0.1),_0_0_4px_rgba(0,0,0,0.05)] flex flex-col justify-between p-5 md:p-6"
                            style={{ 
                                fontFamily: '"LXGW WenKai TC", cursive',
                                borderBottomRightRadius: '24px 80px',
                                borderBottomLeftRadius: '12px 4px',
                            }}
                            initial={{ scale: 0.9, y: -80, rotate: -5, opacity: 0 }}
                            animate={{ scale: 1, y: 0, rotate: 2, opacity: 1 }}
                            exit={{ scale: 0.9, y: 80, rotate: -3, opacity: 0 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Top left: logo + name */}
                            <a 
                                href={selectedApp.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity self-start group"
                                title="Open application"
                                onClick={() => setSelectedApp(null)}
                            >
                                <div className="w-8 h-8 flex-shrink-0 rounded-lg overflow-hidden shadow-sm group-hover:shadow group-hover:scale-105 transition-all">
                                    <img src={selectedApp.icon} alt={selectedApp.title} className="w-full h-full object-cover" />
                                </div>
                                <span className="font-bold text-lg text-[#2c2416] border-b-[1.5px] border-dashed border-[#d6cdc0] group-hover:border-[#8b7355] max-w-[140px] md:max-w-[180px] overflow-hidden text-ellipsis whitespace-nowrap">
                                    {selectedApp.title}
                                </span>
                            </a>

                            {/* Middle Content */}
                            <div className="flex-1 flex items-center justify-center text-center px-4 py-2 overflow-hidden w-full">
                                <p 
                                    className={`leading-relaxed text-[#4a3f35] t-scrollbar-hide ${
                                        selectedApp.quote.length > 40
                                            ? 'text-sm md:text-base overflow-y-auto max-h-[120px] w-full pr-1'
                                            : selectedApp.quote.length > 20
                                                ? 'text-lg md:text-xl'
                                                : 'text-xl md:text-2xl'
                                    }`}
                                >
                                    {selectedApp.quote}
                                </p>
                            </div>

                            {/* Bottom Right: heart outline */}
                            <div className="t-heartbeat self-end text-[#d6cdc0]" style={{ cursor: 'pointer' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
