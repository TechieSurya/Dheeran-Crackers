import React from 'react'
import WhoWeAre from './WhoWeAre'
import QualitySafety from './QualitySafety'
import MissionVision from './MissionVision'
import CustomerTrust from './CustomerTrust'
import AboutBanner from './AboutBanner'

const Aboutpage = () => {
  return (
    <div>
      <AboutBanner />
      <WhoWeAre />
      <QualitySafety />
      <MissionVision />
      <CustomerTrust />
    </div>
  )
}

export default Aboutpage