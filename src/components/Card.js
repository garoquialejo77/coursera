import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  
  // Implement the UI for the Card component according to the instructions.
  // You should be able to implement the component with the elements imported above.
  // Feel free to import other UI components from Chakra UI if you wish to.
  return <VStack background="white" color="black" padding="2" borderRadius="20">
  <Image src={imageSrc} borderRadius="20"></Image>  
  <Heading size="sm">{title}</Heading>
  <Text>{description}</Text>
  <Text size="xs" width="100%" alignContent="left" paddingRight="8px">See More 
  <FontAwesomeIcon icon={faArrowRight} size="1x"></FontAwesomeIcon>
  </Text>
</VStack>;
};

export default Card;
