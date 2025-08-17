import React, { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom"
import {
  faGithub,
  faLinkedin,
  faMedium,
  faStackOverflow,
} from "@fortawesome/free-brands-svg-icons";
import { Box, HStack } from "@chakra-ui/react";

const socials = [
  {
    icon: faEnvelope,
    url: "mailto: hello@example.com",
  },
  {
    icon: faGithub,
    url: "https://github.com",
  },
  {
    icon: faLinkedin,
    url: "https://www.linkedin.com",
  },
  {
    icon: faMedium,
    url: "https://medium.com",
  },
  {
    icon: faStackOverflow,
    url: "https://stackoverflow.com",
  },
];

const Header = () => {
  const handleClick = (e) =>  {
    const id = `${anchor}-section`;
    console.log("secionnnn")
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <Box
      position="fixed"
      top={0}
      left={0}
      right={0}
      translateY={0}
      transitionProperty="transform"
      transitionDuration=".3s"
      transitionTimingFunction="ease-in-out"
      backgroundColor="#18181b"
    >
      <Box color="white" maxWidth="1280px" margin="0 auto">
        <HStack
          px={16}
          py={4}
          justifyContent="space-between"
          alignItems="center"
        >
          <nav>
            {socials.map((item, index)=><Box h='40px' bg='white.200'>
               
                <FontAwesomeIcon icon={item?.icon} size="2x" />
                <a href={item?.url} onClick={handleClick}/> 
   
  </Box>)}
          </nav>
          <nav>
            <HStack spacing={8}>
              <Box color="white" maxWidth="1280px" margin="0 auto">
             
                <a href="/#contact-me" onClick={handleClick}>Projects</a>
               
              </Box>
                        <Box color="white" onClick={handleClick} maxWidth="1280px" margin="0 auto">
                <a href="/#contact-me" onClick={handleClick}>Contact me</a>
               
              </Box>
             
            </HStack>
          </nav>
        </HStack>
      </Box>
    </Box>
  );
};
export default Header;
