import React from 'react'

export default function App(props) {
  return <div dangerouslySetInnerHTML={{__html: props.html || window.location.search}} />
}

