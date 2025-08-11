import './App.css';
import React from 'react';
import Form from './components/Form';
import Service from './components/Service';

class App extends React.Component {
  state = {
    newPassword: false,
    services: [],
    hiddenPassword: false,
  };

  handlePassword = () => {
    const { newPassword } = this.state;
    this.setState({
      newPassword: newPassword === false,
    });
  };

  saveServices = (obj) => {
    this.setState((prevState) => ({
      services: [...prevState.services, obj],
      newPassword: false,
    }));
  };

  removeServices = (obj) => {
    this.setState(({ services }) => ({
      services: services.filter((service) => service !== obj),
    }));
  };

  showPassword = ({ target: { checked } }) => {
    this.setState({ hiddenPassword: checked });
  };

  render() {
    const { newPassword, services, hiddenPassword } = this.state;
    return (
      <div>
        <div>
          <h1>Gerenciador de senhas</h1>
          {newPassword === false
            ? (
              <button
                type="button"
                hidden={ newPassword }
                onClick={ this.handlePassword }
              >
                Cadastrar nova senha
              </button>
            ) : <Form
              saveServices={ this.saveServices }
              handlePassword={ this.handlePassword }
            />}
        </div>
        {services.length === 0 ? (
          <h3>Nenhuma senha cadastrada</h3>
        ) : (
          <div>
            <label>
              <input
                type="checkbox"
                onChange={ this.showPassword }
              />
              Esconder senhas
            </label>
            {
              services.map((obj, index) => (
                <Service
                  obj={ obj }
                  removeServices={ this.removeServices }
                  hiddenPassword={ hiddenPassword }
                  key={ index }
                />
              ))
            }
          </div>
        )}
      </div>
    );
  }
}

export default App;
