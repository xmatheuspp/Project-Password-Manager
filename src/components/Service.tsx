import React from 'react';
import PropTypes from 'prop-types';

class Service extends React.Component {
  render() {
    const { obj, removeServices, hiddenPassword } = this.props;
    return (
      <div>
        <h4>
          <a
            href={ obj.url }
            target="blank"
          >
            {obj.service}
          </a>
        </h4>
        <p>{obj.login}</p>
        <p>{hiddenPassword ? '******' : obj.password}</p>
        <button
          type="button"
          onClick={ () => removeServices(obj) }
          data-testid="remove-btn"
        >
          Remover
        </button>
      </div>
    );
  }
}

Service.propTypes = {
  obj: PropTypes.shape({
    service: PropTypes.string,
    login: PropTypes.string,
    password: PropTypes.string,
    url: PropTypes.string,
  }),
  removeServices: PropTypes.func,
  hiddenPassword: PropTypes.bool,
}.isRequired;

export default Service;
