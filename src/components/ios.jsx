import React from 'react'

const IOS = ({children,bg}) => {
  return (
<div style={{
 backgroundColor:bg,
//  paddingTop:"50px"

}}>
        <div className='container'>
    {children}
</div>
</div>

  
  )
}

export default IOS