import { ActionIcon, Button } from "@mantine/core";
import {
  IconBellRinging,
  IconLayoutSidebarLeftCollapseFilled,
  IconLogout,
} from "@tabler/icons-react";
import ProfileMenu from "./ProfileMenu";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeJwt } from "../../Slices/JwtSlice";
import { removeUser } from "../../Slices/UserSlice";

const Header = () => {
  const jwt = useSelector((state: any) => state.jwt);
  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(removeJwt());
    dispatch(removeUser());
  };

  
  return (
    <div className="w-full bg-light shadow-sm h-16 flex justify-between px-5 items-center">
      <ActionIcon variant="transparent" size={"lg"} aria-label="Settings">
        <IconLayoutSidebarLeftCollapseFilled
          style={{ width: "90%", height: "90%" }}
          className=""
          stroke={1.5}
        />
      </ActionIcon>

      <div className="flex gap-4 items-center">
        {jwt && (
          <ActionIcon variant="transparent" size={"md"} aria-label="Notifications">
            <IconBellRinging
              style={{ width: "90%", height: "90%" }}
              stroke={2}
            />
          </ActionIcon>
        )}
        {jwt && <div className="text-gray-300">|</div>}
        {jwt && <ProfileMenu />}
        {jwt ? (
          <ActionIcon variant="light" color="red" size="lg" onClick={handleLogout}>
            <IconLogout stroke={1.5} size={20} />
          </ActionIcon>
        ) : (
          <Link to={"/login"}>
            <Button>Login</Button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Header;
