import React, { Component } from 'react';

class ChatMessage extends Component {

    render() {
    const { position = 'left', message } = this.props;
    const isRight = position.toLowerCase() === 'right';
    
    const align = isRight ? 'text-right' : 'text-left';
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
        <span className={`d-block text-secondary ${align}`} style={messageStyles}>
            {message}
        </span>
        </div>
    </div>
    }
    
}

export default ChatMessage;