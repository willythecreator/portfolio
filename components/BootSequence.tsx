'use client'
import { termFont, useTyped } from './Typed'
import './terminal.css'

const LOG = `ARCBYTE INDUSTRIES (TM) UNIFIED OPERATING SYSTEM
COPYRIGHT 2079 ARCBYTE INDUSTRIES
-- SERVER 6 --

> POWER ON SELF TEST ............ OK
> MEMORY 640K ................... OK
> MOUNTING /PROJECTS ............ OK
> LOADING PERSONNEL FILE: WILLY . OK
> ESTABLISHING UPLINK ........... OK

WARNING: UNREGISTERED VISITOR DETECTED.
ACCESS LEVEL GRANTED: GUEST.
`

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const { shown, done, skip } = useTyped(LOG, 22)

  return (
    <div className={`tm ${termFont.className}`}>
      <div className="tm-roll" />
      <button autoFocus className="tm-boot" onClick={done ? onComplete : skip}>
        <span className="tm-cursor">{shown}</span>
        {done && '\n\n[ PRESS ENTER OR TAP TO CONTINUE ]'}
      </button>
    </div>
  )
}