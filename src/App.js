import React, { useState, useEffect } from 'react';
import {
  ChakraProvider, 
  Box, 
  Flex, 
  HStack, 
  IconButton, 
  useColorMode, 
  useColorModeValue,
  Drawer,
  DrawerContent,
  DrawerOverlay,
  DrawerCloseButton,
  DrawerBody,
  useDisclosure,
  Text,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  useToast
} from '@chakra-ui/react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { 
  MoonIcon, 
  SunIcon, 
  HamburgerIcon,
  BellIcon
} from '@chakra-ui/icons';
import Sidebar from './components/Sidebar';
import { FiLogOut, FiSettings } from 'react-icons/fi';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Dashboard from './components/Dashboard';
import CategoryView from './components/CategoryView';
import axios from 'axios';
import { ColorModeScript } from '@chakra-ui/react';
import theme from './theme';

const API_URL = 'http://localhost:5001/api';

function App() {
  const [expenses, setExpenses] = useState([]);
  const { colorMode, toggleColorMode } = useColorMode();
  const toast = useToast();

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await axios.get(`${API_URL}/expenses`);
      setExpenses(response.data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    }
  };

  const addExpense = async (expense) => {
    try {
      console.log('Sending expense data:', expense);
      const response = await axios.post(`${API_URL}/expenses`, expense);
      console.log('Server response:', response.data);
      setExpenses([response.data, ...expenses]);
      return true;
    } catch (error) {
      console.error('Error adding expense:', error.response?.data || error.message);
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to add expense',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return false;
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(`${API_URL}/expenses/${id}`);
      setExpenses(expenses.filter(expense => expense._id !== id));
      toast({
        title: 'Success',
        description: 'Expense deleted successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error deleting expense:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete expense',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const editExpense = async (updatedExpense) => {
    try {
      const response = await axios.put(`${API_URL}/expenses/${updatedExpense._id}`, updatedExpense);
      setExpenses(expenses.map(exp => exp._id === updatedExpense._id ? response.data : exp));
      toast({
        title: 'Success',
        description: 'Expense updated successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error updating expense:', error);
      toast({
        title: 'Error',
        description: 'Failed to update expense',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };



  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <ChakraProvider theme={theme}>
      <ColorModeScript initialColorMode={theme.config.initialColorMode} />
      <Router>
        <Box minH="100vh" bg={useColorModeValue('gray.50', 'gray.900')}>
          {/* Sidebar */}
          <Box
            display={{ base: 'none', md: 'block' }}
            w="60"
          >
            <Sidebar />
          </Box>

          {/* Mobile Drawer */}
          <Drawer
            isOpen={isOpen}
            placement="left"
            onClose={onClose}
            size="full"
          >
            <DrawerOverlay />
            <DrawerContent>
              <DrawerCloseButton />
              <DrawerBody p={0}>
                <Sidebar />
              </DrawerBody>
            </DrawerContent>
          </Drawer>

          {/* Main Content */}
          <Box ml={{ base: 0, md: '60' }} transition=".3s ease">
            {/* Top Navigation */}
            <Flex
              as="header"
              align="center"
              justify="space-between"
              w="full"
              px="4"
              bg={useColorModeValue('white', 'gray.800')}
              borderBottomWidth="1px"
              borderColor={useColorModeValue('gray.200', 'gray.700')}
              h="20"
            >
              <IconButton
                display={{ base: 'flex', md: 'none' }}
                onClick={onOpen}
                variant="outline"
                aria-label="open menu"
                icon={<HamburgerIcon />}
              />

              <Text
                display={{ base: 'flex', md: 'none' }}
                fontSize="2xl"
                fontWeight="bold"
                color={useColorModeValue('blue.600', 'blue.200')}
              >
                ExpenseTrack
              </Text>

              <HStack spacing="4">
                <IconButton
                  size="lg"
                  variant="ghost"
                  aria-label="notifications"
                  icon={<BellIcon />}
                />
                <IconButton
                  size="lg"
                  variant="ghost"
                  aria-label="open menu"
                  icon={colorMode === 'light' ? <MoonIcon /> : <SunIcon />}
                  onClick={toggleColorMode}
                />
                <Menu>
                  <MenuButton>
                    <Avatar size="sm" name="John Doe" />
                  </MenuButton>
                  <MenuList>
                    <MenuItem icon={<FiSettings />}>Settings</MenuItem>
                    <MenuItem icon={<FiLogOut />}>Logout</MenuItem>
                  </MenuList>
                </Menu>
              </HStack>
            </Flex>

            <Box as="main" p="4" ml={{ base: 0, md: '60' }}>
              <Routes>
                <Route path="/" element={<Dashboard expenses={expenses} />} />
                <Route path="/add" element={<ExpenseForm onSubmit={addExpense} />} />
                <Route path="/expenses" element={<ExpenseList expenses={expenses} onDelete={deleteExpense} onEdit={editExpense} />} />
                <Route path="/categories" element={<CategoryView expenses={expenses} />} />
              </Routes>
            </Box>
          </Box>
        </Box>
      </Router>
    </ChakraProvider>
  );
}

export default App;