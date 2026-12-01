import React, { Component } from 'react';

class ChatMessage extends Component {

    render() {
    const {
    position = 'left',
    message,
    timestamp
    } = this.props;

    const isRight = position.toLowerCase() === 'right';
    
    const align = isRight ? 'text-right' : 'text-left';
    const time = new Date(timestamp).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit'
    });
    const justify = isRight ? 'justify-content-end' : 'justify-content-start';
    
    const messageBoxStyles = {
    maxWidth: '70%',
    flexGrow: 0,

    background: isRight ? '#ffd6ea' : '#ebe0ff',
    borderRadius: isRight
  ? '20px 20px 4px 20px'
  : '20px 20px 20px 4px',
    padding: '12px 16px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.08)'
    };
    
    const messageStyles = {
    fontWeight: 500,
    lineHeight: 1.4,
    whiteSpace: 'pre-wrap',
    color: '#5f5272'
    };
    
    return <div className={`w-100 my-1 d-flex ${justify}`}>
        <div style={messageBoxStyles}>
        <div className={align}>

        <span
            className={`d-block ${align}`}
            style={messageStyles}
        >
            {message}
        </span>

        <div
            style={{
            fontSize: '0.7rem',
            color: '#9f91b7',
            opacity: 0.7,
            marginTop: '4px'
            }}
        >
            {time}
        </div>

        </div>
        </div>
    </div>
    }
    
}

export default ChatMessage;