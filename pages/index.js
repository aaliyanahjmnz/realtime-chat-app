
import React, { Component } from 'react';
import Layout from '../components/Layout';
import Chat from '../components/Chat';

class IndexPage extends Component {

  state = { user: null }
  
  handleKeyUp = evt => {
    if (evt.keyCode === 13) {
      const user =  evt.target.value;
      this.setState({ user });
    }
  }
  
  render() {
    const { user } = this.state;
    
    const nameInputStyles = {
      background: '#ffffff',
      color: '#6d5d7a',
      border: '2px solid #ffd1e8',
      borderRadius: '20px',
      fontSize: '3rem',
      fontWeight: 500,
      boxShadow: 'none !important'
    };
    
    return (
      <Layout pageTitle="Realtime Chat">
      
        <main className="container-fluid position-absolute h-100">
        
          <div className="row position-absolute w-100 h-100">
          
            <section
            className="col-md-8 d-flex flex-row flex-wrap align-items-center align-content-center px-5"
            style={{
            background: 'linear-gradient(135deg, #ffe6f2, #f0e8ff)'
            }}
            >
              <div className="px-5 mx-5">
              
                <span
                className="d-block w-100 h1"
                style={{
                  marginTop: -50,
                  color: '#6d5d7a'
                }}>
                  {
                    user
                      ? (<span>
                          <span style={{color: '#e29bc2'}}>🐾 Welcome!</span> {user}
                        </span>)
                      : <>
                      <div
                        style={{
                          fontSize: '1.3rem',
                          color: '#e29bc2',
                          marginBottom: '10px'
                        }}
                      >
                        🐾 PawPal
                      </div>

                      What is your name?
                    </>
                  }
                </span>
                
                { !user && <input type="text" className="form-control mt-3 px-3 py-2" onKeyUp={this.handleKeyUp} autoComplete="off" style={nameInputStyles} /> }
                
              </div>
            </section>
            
            <section
            className="col-md-4 position-relative d-flex flex-wrap h-100 align-items-start align-content-between px-0"
            style={{
              background: '#fffafd',
              borderLeft: '2px solid #ffe0f0',
              boxShadow: '-5px 0px 20px rgba(0,0,0,0.08)'
            }}
            >
            { user && <Chat activeUser={user} /> }
            </section>
            
          </div>
          
        </main>
        
      </Layout>
    );
  }
  
}

export default () => (
  <IndexPage />
);