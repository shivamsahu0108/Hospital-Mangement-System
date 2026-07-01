import { Avatar, Loader, Text } from "@mantine/core";
import {
  IconCalendarCheck,
  IconHeartbeat,
  IconLayoutGrid,
  IconUser,
  IconMoodSmileBeam,
  IconPill,
} from "@tabler/icons-react";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { useProfilePicture } from "../../../Hooks/useProfilePicture";
import { getUserProfile } from "../../../Service/UserService";

const links = [
  {
    name: "Dashboard",
    url: "/doctor/dashboard",
    icon: <IconLayoutGrid stroke={1.5} />,
  },
  { name: "Profile", url: "/doctor/profile", icon: <IconUser stroke={1.5} /> },
  {
    name: "Patients",
    url: "/doctor/patients",
    icon: <IconMoodSmileBeam stroke={1.5} />,
  },
  {
    name: "Appointments",
    url: "/doctor/appointments",
    icon: <IconCalendarCheck stroke={1.5} />,
  },
  {
    name: "Pharmacy",
    url: "/doctor/pharmacy",
    icon: <IconPill stroke={1.5} />,
  },
];

const Sidebar = () => {
  const user = useSelector((state: any) => state.user);
  const {
    profileImage: profilePicture,
    isImageLoading,
    fetchProfilePicture: getProfilePicture,
  } = useProfilePicture();
  useEffect(() => {
    if (!user) return;
    getUserProfile(user.id)
      .then((data) => {
        getProfilePicture(data);
      })
      .catch((err) => console.log(err));
  }, []);
  return (
    <div className="h-full bg-dark w-64 shrink-0 flex flex-col items-center overflow-hidden">
      <div className="py-3 text-primary-400 flex gap-1 items-center mt-3 shrink-0">
        <IconHeartbeat size={40} stroke={2.5} />
        <span className="font-heading font-semibold text-3xl">Pulse</span>
      </div>

      <div className="flex flex-col gap-5 mt-16 w-full px-4 flex-1 overflow-y-auto">
        <div className="flex flex-col gap-1 items-center">
         {isImageLoading ? (
              <Loader size="xl" color="white" />
            ) : ( <div className="p-1 bg-white rounded-full shadow-lg">
            
              <Avatar
                src={profilePicture || "/avtar.png"}
                size="xl"
                variant="filled"
                className="rounded-full"
                alt="it's me"
              />
            
          </div>)}
          <span className="font-medium text-light text-lg mt-2">
            {user.name}
          </span>
          <Text c="dimmed" className="text-light" size="xs">
            {user.role}
          </Text>
        </div>

        <div className="flex flex-col gap-1 mt-4 mb-4">
          {links.map((link) => (
            <NavLink
              to={link.url}
              key={link.url}
              className={({ isActive }) =>
                `flex items-center gap-3 w-full font-medium px-4 py-4 rounded-lg transition-colors duration-200 ${
                  isActive
                    ? "bg-primary-400 text-dark"
                    : "text-white hover:bg-gray-100 hover:text-dark"
                }`
              }
            >
              {link.icon}
              <span>{link.name}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
