import { AppWindowIcon, CodeIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

import Tab1 from './TabsRepo/Tab1'
import Tab2 from './TabsRepo/Tab2'
// import Tab3 from './TabsRepo/Tab3'

import { Sun, Moon, MonitorCog } from 'lucide-react';

import { useState, useEffect } from 'react'

const TabsContainer = () => {
    const [isDark, setIsDark] = useState<boolean>(false)

    const getSystemTheme = () => isDark === window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    const setSystemTheme = () => {
        const booleanSystemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        const systemTheme = booleanSystemTheme === true ? 'dark' : ''

        localStorage.setItem('theme', systemTheme)
        document.documentElement.classList.toggle('dark', booleanSystemTheme)
        setIsDark(booleanSystemTheme)
    }

    useEffect(() => {
        let theme = localStorage.getItem('theme') as 'dark' | 'light' | '' | undefined | null
        console.log('SYSYTEM THEME', window.matchMedia('(prefers-color-scheme: dark)').matches)
        if(!theme) theme = getSystemTheme()
        if(theme === 'dark') document.documentElement.classList.add('dark')
        if(theme === 'dark') setIsDark(true)
        console.log(isDark)
    }, [])

    const changeTheme = () => {
        const newTheme = isDark === true ? 'light' : 'dark' 
        localStorage.setItem('theme', newTheme)

        if(newTheme === 'dark') {
            document.documentElement.classList.add('dark')
            setIsDark(true)
        }
        else {
            document.documentElement.classList.remove('dark')
            setIsDark(false)
        }
        
        console.log(isDark, localStorage.getItem('theme'))
    }

    return (
        <div className="p-40" >
            <Tabs>
                <div className="flex justify-between">
                    <TabsList>
                        <TabsTrigger value="Tab1">tab1</TabsTrigger>
                        <TabsTrigger value="Tab2">tab2</TabsTrigger>
                        <TabsTrigger value="Tab3">tab3</TabsTrigger>
                    </TabsList>
                    <button onClick={setSystemTheme}><MonitorCog /></button>
                    <button onClick={changeTheme}>
                        {isDark
                        ? <Moon />
                        : <Sun />
                        }
                    </button>
                </div>
                <TabsContent value="Tab1"><Tab1 /></TabsContent>
                <TabsContent value="Tab2"><Tab2 /></TabsContent>
                <TabsContent value="Tab3">tab3</TabsContent>
            </Tabs>
        </div>
    )
}

export default TabsContainer