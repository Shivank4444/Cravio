"use client";

import { UserButton } from '@clerk/nextjs'
import { Cookie, Refrigerator, Sparkles, UtensilsCrossed } from 'lucide-react'
import React from 'react'

const UserDropdown = () => {
  return (
    <div>
        <UserButton>
            <UserButton.MenuItems>
                <UserButton.Link
                    label="My Recipes"
                    labelIcon={<Cookie size={16} />}
                    href="/recipes"
                />
                <UserButton.Link
                        label="Smart Planner"
                        labelIcon={<Sparkles size={16} />}
                        href="/planner"
                /> 
                <UserButton.Link
                    label="My Pantry"
                    labelIcon={<Refrigerator size={16} />}
                    href="/pantry"
                />
            <UserButton.Action label="manageAccount" />
            </UserButton.MenuItems>
        </UserButton>
    </div>
  )
}

export default UserDropdown