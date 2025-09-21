import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MdDashboard } from 'react-icons/md';
import { FaHeart } from 'react-icons/fa';
import { CgProfile } from 'react-icons/cg';
import { IoMdLogOut } from 'react-icons/io';
import { GiMedicines } from 'react-icons/gi';
import { PiBowlFoodBold } from 'react-icons/pi';

import { StyledNavbar, NavItem, Aside } from './style';


const Navbar = ({ logout }) => {
  const navigate = useNavigate();

  return (
    <StyledNavbar>
      <div>
        {/* <Logo src={} alt="Logo" /> */}

        <NavItem onClick={() => navigate('/dashboard')}>
          <MdDashboard />
          Dashboard
        </NavItem>

        <NavItem onClick={() => navigate('/probiotic')}>
          <GiMedicines />
          Probiotics
        </NavItem>

        <NavItem onClick={() => navigate('/diet')}>
          <PiBowlFoodBold />
          Diet
        </NavItem>

        <NavItem onClick={() => navigate('/lifestyle')}>
          <FaHeart />
          Lifestyle
        </NavItem>
      </div>

      <Aside>
        <NavItem onClick={() => navigate('/profile')}>
          <CgProfile />
        </NavItem>

        <NavItem onClick={() => logout({ returnTo: window.location.origin })}>
          <IoMdLogOut />
        </NavItem>
      </Aside>
    </StyledNavbar>
  );
};

export default Navbar;