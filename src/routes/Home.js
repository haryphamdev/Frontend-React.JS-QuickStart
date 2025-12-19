import React, { PureComponent } from "react";
import { Redirect } from "react-router-dom";
import { connect } from "react-redux";
import PropTypes from "prop-types";

class Home extends PureComponent {
  render() {
    const { isLoggedIn } = this.props;

    // Fallback safety: if auth state is undefined
    if (isLoggedIn === undefined) return null;

    const redirectPath = isLoggedIn ? "/system/user-manage" : "/login";

    return <Redirect to={redirectPath} />;
  }
}

Home.propTypes = {
  isLoggedIn: PropTypes.bool,
};

const mapStateToProps = (state) => ({
  isLoggedIn: state?.admin?.isLoggedIn,
});

export default connect(mapStateToProps)(Home);
