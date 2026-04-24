import React from 'react'

const AnnouncementBar = () => {
  return (
    <div className="w-full border-b border-Neutral-1000 bg-white px-4 py-2.5">
      <div className="mx-auto flex items-center justify-center gap-2">
        <span className="inline-flex items-center justify-center rounded-full border border-Neutral-1000 bg-Neutral-1300 px-2.5 py-0.5 text-[10px] font-medium text-Neutral-200 whitespace-nowrap">
          Announcement
        </span>
        <span className="flex-[1 0 0] text-[12px]  font-medium leading-5 text-Neutral-50 font-inter font-medium md:text-xs">
          We are happy to announce that we raised $2 Million in Seed Funding
        </span>
      </div>
    </div>
  )
}

export default AnnouncementBar