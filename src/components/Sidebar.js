import React from 'react';
import {
  Box,
  VStack,
  Icon,
  Text,
  Flex,
  useColorModeValue
} from '@chakra-ui/react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiHome, 
  FiDollarSign, 
  FiPieChart, 
  FiFolder, 
  FiBarChart2
} from 'react-icons/fi';

const menuItems = [
  { name: 'Dashboard', icon: FiHome, path: '/' },
  { name: 'Add Expense', icon: FiDollarSign, path: '/add' },
  { name: 'Expenses', icon: FiFolder, path: '/expenses' },
  { name: 'Categories', icon: FiPieChart, path: '/categories' },
  { name: 'Reports', icon: FiBarChart2, path: '/reports' }
];

const SidebarItem = ({ icon, name, path, isActive }) => {
  const activeBg = useColorModeValue('blue.50', 'blue.800');
  const activeColor = useColorModeValue('blue.600', 'blue.200');
  const hoverBg = useColorModeValue('gray.100', 'gray.700');

  return (
    <Flex
      as={Link}
      to={path}
      align="center"
      p="4"
      mx="4"
      borderRadius="lg"
      role="group"
      cursor="pointer"
      _hover={{
        bg: hoverBg,
        transform: 'translateX(4px)',
      }}
      bg={isActive ? activeBg : 'transparent'}
      color={isActive ? activeColor : undefined}
      transition="all 0.3s"
    >
      <Icon
        mr="4"
        fontSize="16"
        as={icon}
        transition="all 0.3s"
        _groupHover={{
          transform: 'scale(1.1)',
        }}
      />
      <Text fontSize="sm" fontWeight={isActive ? "bold" : "normal"}>
        {name}
      </Text>
    </Flex>
  );
};

function Sidebar() {
  const location = useLocation();
  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  return (
    <Box
      as="nav"
      pos="fixed"
      top="0"
      left="0"
      h="100vh"
      pb="10"
      overflowX="hidden"
      overflowY="auto"
      bg={bg}
      borderRight="1px"
      borderRightColor={borderColor}
      w="60"
      transition="transform 0.3s"
      css={{
        '&::-webkit-scrollbar': {
          width: '4px',
        },
        '&::-webkit-scrollbar-track': {
          width: '6px',
        },
        '&::-webkit-scrollbar-thumb': {
          background: borderColor,
          borderRadius: '24px',
        },
      }}
    >
      <Flex h="20" alignItems="center" justifyContent="center" px="8">
        <Text fontSize="2xl" fontWeight="bold" color={useColorModeValue('blue.600', 'blue.200')}>
          ExpenseTrack
        </Text>
      </Flex>

      <VStack spacing="1">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.name}
            icon={item.icon}
            name={item.name}
            path={item.path}
            isActive={location.pathname === item.path}
          />
        ))}
      </VStack>
    </Box>
  );
}

export default Sidebar;