import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
} from "@heroui/react";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext/AuthContext.jsx";
import {NavLink} from 'react-router-dom'
import { useNavigate } from "react-router-dom";  

export const AcmeLogo = () => {
  return (
    <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
      <path
        clipRule="evenodd"
        d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};

export default function Nav() {

    const navigate = useNavigate()
  const {userEmail , setuserToken ,setuserEmail , userData, setuserData} = useContext(AuthContext)
  function logout(){
    navigate('/')
    localStorage.removeItem('token')
    localStorage.removeItem('email')
    setuserToken(null)
    setuserEmail(null)
    setuserData(null)
  }
  return (
    <Navbar className="px-2  md:px-25 ">
      <NavbarBrand>
        <NavLink to='/home' className="text-black flex items-center gap-2">

        <AcmeLogo />
        <p className="font-bold text-inherit">Social media app</p>
        </NavLink>
      </NavbarBrand>
      <div className="flex justify-end gap-5">

      

      <NavbarContent as="div" justify="end">
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="secondary"
              name="Jason Hughes"
              size="sm"
              src={userData?.photo}
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="profile" className="h-14 gap-2">
              <p className="font-semibold">Signed in as</p>
              <p className="font-semibold">{userEmail}</p>
            </DropdownItem>
             <DropdownItem key='prof'><NavLink to='/profile'>Profile</NavLink></DropdownItem> 
            <DropdownItem key="logout" color="danger" onPress={logout}>
              Log Out , {userData?.name}
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>
      </div>
    </Navbar>
  );
}
