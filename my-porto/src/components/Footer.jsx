import React from 'react'

const Footer = () => {
  return (
    <div className='footer bg-slate-300 shadow mt-20' id='sosial'>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <p className='py-2'>
          &copy; Hak Cipta Dilindungi oleh <span className='font-bold'>Pemerintah Bayangan</span>
        </p>
        <div className="sosial-footer flex items-center gap-4">
        <i className='ri-facebook-circle-fill text-2xl'></i>
        <i className='ri-twitter-fill text-2xl'></i>
        <i className='ri-youtube-fill text-2xl'></i>
        <i className='ri-github-fill text-2xl'></i>
        <i className='ri-whatsapp-fill text-2xl'></i>
        </div>
      </div>
    </div>
  )
}

export default Footer