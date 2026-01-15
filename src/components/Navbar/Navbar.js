import React from 'react';
import PropTypes from 'prop-types';
import { NavbarWrapper } from './Navbar.styled';

const Navbar = () => (
 <NavbarWrapper data-testid="Navbar">
    Navbar Component
 </NavbarWrapper>
);

Navbar.propTypes = {};

Navbar.defaultProps = {};

export default Navbar;
