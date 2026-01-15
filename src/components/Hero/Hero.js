import React from 'react';
import PropTypes from 'prop-types';
import { HeroWrapper } from './Hero.styled';

const Hero = () => (
 <HeroWrapper data-testid="Hero">
    Hero Component
 </HeroWrapper>
);

Hero.propTypes = {};

Hero.defaultProps = {};

export default Hero;
