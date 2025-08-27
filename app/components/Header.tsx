"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { motion } from "framer-motion"
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline"

export default function Header() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => setMounted(true), [])

  return (
    <motion.header
      className="sticky top-0 z-50 bg-background/80 backdrop-blur-md"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-2 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">SecWings Pro</span>
            <div className="flex items-center">
              <Image
                src="/Logo.png"
                alt="安翎时代 SecWings Logo"
                width={48}
                height={48}
                className="rounded-lg mt-2"
              />
              <div className="ml-3 flex flex-col">
                <div className="text-lg font-bold text-foreground tracking-wide">
                  安翎时代
                </div>
                <div className="text-xs font-medium text-muted-foreground/80 tracking-widest uppercase">
                  SecWings
                </div>
              </div>
            </div>
          </Link>
        </div>
        <div className="flex gap-x-12">
          <Link
            href="#solutions"
            className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors"
          >
            解决方案
          </Link>
          <Link
            href="#products"
            className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors"
          >
            产品系列
          </Link>
          <Link
            href="#cases"
            className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors"
          >
            客户案例
          </Link>
          <Link
            href="#about"
            className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors"
          >
            关于我们
          </Link>
          <Link
            href="#contact"
            className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors"
          >
            联系我们
          </Link>
        </div>
        <div className="flex flex-1 justify-end">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full p-2 bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
            >
              {theme === "dark" ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
            </button>
          )}
        </div>
      </nav>
    </motion.header>
  )
}
