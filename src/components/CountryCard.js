import React from 'react';
import { Box, Image, Text, Heading } from '@chakra-ui/react';

const CountryCard = ({ country, onSelect, isSelected }) => {
    return (
        <Box
            p={4}
            shadow="lg"
            borderWidth="1px"
            borderRadius="lg"
            overflow="hidden"
            bg={isSelected ? "purple.100" : "white"}
            textAlign="center"
            cursor="pointer"
            transition="transform 0.2s"
            _hover={{ transform: 'scale(1.05)' }}
            onClick={() => onSelect(country.name, "click")}
            onMouseEnter={() => onSelect(country.name, "hover")}
            onContextMenu={(e) => {
                e.preventDefault();
                onSelect(country.name, "right-click");
            }}
            onMouseLeave={() => onSelect(country.name, "leave")}
            onDoubleClick={() => onSelect(country.name, "double-click")}
        >
            <Image src={country.flagUrl} alt={`${country.name} Flag`} boxSize="150px" objectFit="contain" mx="auto" />
            <Heading as="h3" size="md" mt={4}>{country.name}</Heading>
        </Box>
    );
};

export default CountryCard;