"use client"

import { createContext, useContext } from "react"

import { iupcLinks, iupcPage, type IupcContent } from "@/features/iupc/data/iupc"

const IupcContext = createContext<IupcContent>({ page: iupcPage, links: iupcLinks })

/** Gives the IUPC page's parts this edition's content (from the CMS, else the page's own). */
export function IupcProvider({ content, children }: { content: IupcContent; children: React.ReactNode }) {
  return <IupcContext.Provider value={content}>{children}</IupcContext.Provider>
}

export const useIupc = () => useContext(IupcContext)
