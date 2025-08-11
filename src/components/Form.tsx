import React from 'react';
import PropTypes from 'prop-types';

class Form extends React.Component {
  state = {
    service: '',
    login: '',
    password: '',
    url: '',
    isDisable: true,
    minLength: '',
    maxLength: '',
    lettersAndNumbers: '',
    specialCaracteres: '',
    hiddenPassword: false,
  };

  handleDisplay = (validation1, validation2, validation3, validation4) => {
    const valid = 'valid-password-check';
    const invalid = 'invalid-password-check';
    this.setState({
      minLength: validation1 ? (
        valid
      ) : (
        invalid
      ),
      maxLength: validation2 ? (
        valid
      ) : (
        invalid
      ),
      lettersAndNumbers: validation3 ? (
        valid
      ) : (
        invalid
      ),
      specialCaracteres: validation4 ? (
        valid
      ) : (
        invalid
      ),
    });
  };

  handleValidation = () => {
    const { service, login, password } = this.state;
    const numbers = ['0', '1', '2', '3', '4',
      '5', '6', '7', '8', '9'];
    const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g',
      'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q',
      'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
    const specialCaracteres = ['!', '.', '*', '&', '%',
      '$', '#', '@', '?', '-', '='];
    const minLength = 8;
    const maxLength = 16;
    const minLengthValidation = password.length >= minLength;
    const maxLengthValidation = password.length <= maxLength;
    const validation1 = service.length > 0
      && login.length > 0 && password.length >= minLength
      && password.length <= maxLength;
    const validation2 = numbers.some((number) => password.includes(number));
    const validation3 = letters.some((letter) => password.includes(letter));
    const validation4 = specialCaracteres.some(
      (caractere) => password.includes(caractere),
    );
    const finalValidation = validation1 && validation2
      && validation3 && validation4;
    this.setState(
      ({ isDisable: !finalValidation }),
      () => this.handleDisplay(
        minLengthValidation,
        maxLengthValidation,
        validation2 && validation3,
        validation4,
      ),
    );
  };

  handleInput = ({ target }) => {
    const { name, value } = target;
    this.setState(({ [name]: value }), this.handleValidation);
  };

  showPassword = ({ target: { checked } }) => {
    this.setState({ hiddenPassword: checked });
  };

  render() {
    const { service, login,
      password, url,
      isDisable,
      minLength, maxLength,
      lettersAndNumbers,
      specialCaracteres,
      hiddenPassword,
    } = this.state;
    const { handlePassword, saveServices } = this.props;
    return (
      <form>
        <div className="form-container">
          <div className="form">
            <label>
              <span>Nome do serviço</span>
              <input
                type="text"
                name="service"
                onChange={ this.handleInput }
              />
            </label>
            <label>
              <span>Login</span>
              <input
                type="text"
                name="login"
                onChange={ this.handleInput }
              />
            </label>
            <label>
              <span>Senha</span>
              <input
                type={ hiddenPassword ? 'text' : 'password' }
                name="password"
                onChange={ this.handleInput }
              />
            </label>
            <label>
              <span>URL</span>
              <input
                type="text"
                name="url"
                onChange={ this.handleInput }
              />
            </label>
          </div>
          <div>
            <ul>
              <li
                className={ minLength }
              >
                Possuir 8 ou mais caracteres
              </li>
              <li
                className={ maxLength }
              >
                Possuir até 16 caracteres
              </li>
              <li
                className={ lettersAndNumbers }
              >
                Possuir letras e números
              </li>
              <li
                className={ specialCaracteres }
              >
                Possuir algum caractere especial
              </li>
            </ul>
            <input
              type="checkbox"
              onChange={ this.showPassword }
              data-testid="show-hide-form-password"
            />
            Mostrar Senha
          </div>
        </div>
        <button
          type="button"
          disabled={ isDisable }
          onClick={ () => saveServices({
            service, login, password, url,
          }) }
        >
          Cadastrar
        </button>
        <button
          type="button"
          onClick={ handlePassword }
        >
          Cancelar
        </button>
      </form>
    );
  }
}

Form.propTypes = {
  handlePassword: PropTypes.func,
  saveServices: PropTypes.func,
}.isRequired;

export default Form;
