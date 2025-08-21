import React, { useState } from 'react';
import { Box, Heading, Container, VStack, Text, SimpleGrid } from '@chakra-ui/react';
import CountryList from './components/CountryList';
import countriesData from './data';

const App = () => {
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [selectionCount, setSelectionCount] = useState(0);
    const [lastSelected, setLastSelected] = useState(null);

    const handleCountrySelect = (countryName) => {
        if (lastSelected && lastSelected === countryName) {
            return;
        }

        const country = countriesData.find(c => c.name === countryName);
        if (country) {
            setSelectedCountry(country);
            setSelectionCount(prevCount => prevCount + 1);
            setLastSelected(countryName);
        }
    };

    return (
        <Box bg="#282c34" minH="100vh" color="white" py={10}>
            <Box bg="teal.500" py={5} px={10} mb={10} textAlign="center">
                <Heading as="h1" size="2xl">Countries of the World</Heading>
            </Box>

            <Container maxW="container.xl">
                <CountryList countries={countriesData} onSelect={handleCountrySelect} selectedCountry={selectedCountry} />

                {selectedCountry && (
                    <Box
                        bg="white"
                        color="gray.800"
                        p={6}
                        mt={8}
                        borderRadius="md"
                        shadow="md"
                        textAlign="center"
                    >
                        <img
                            src={selectedCountry.flagUrl}
                            alt={`${selectedCountry.name} Flag`}
                            style={{ width: '200px', margin: '0 auto 1rem', display: 'block' }}
                        />
                        <Heading as="h2" size="lg" mb={2}>{selectedCountry.fullName}</Heading>
                        <VStack spacing={1} align="center">
                            <Text><strong>Country Code:</strong> {selectedCountry.code}</Text>
                            <Text><strong>Phone Code:</strong> {selectedCountry.phoneCode}</Text>
                            <Text><strong>Currency Code:</strong> {selectedCountry.currencyCode}</Text>
                            <Text><strong>Language Code:</strong> {selectedCountry.languageCode}</Text>
                            <Text mt={4} fontWeight="bold">Times Selected: {selectionCount}</Text>
                        </VStack>
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default App;