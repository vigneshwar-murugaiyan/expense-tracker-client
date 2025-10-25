import React, { useState, useEffect, useCallback } from 'react';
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
  useToast
} from '@chakra-ui/react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { 
  MoonIcon, 
  SunIcon, 
  HamburgerIcon
} from '@chakra-ui/icons';
import Sidebar from './components/Sidebar';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Dashboard from './components/Dashboard';
import CategoryView from './components/CategoryView';
import Reports from './components/Reports';
import axios from 'axios';
import { ColorModeScript } from '@chakra-ui/react';
import theme from './theme';

const API_URL = 'http://localhost:5001/api';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  // Removed color mode
  const toast = useToast();

  const fetchCategories = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/categories`);
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch categories',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  }, [toast]);

  const fetchExpenses = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/expenses`);
      setExpenses(response.data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch expenses',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  }, [toast]);

  useEffect(() => {
    fetchCategories();
    fetchExpenses();
  }, [fetchCategories, fetchExpenses]);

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

  const addCategory = async (categoryData) => {
    try {
      // Clean the category data before sending
      const cleanedData = {
        name: categoryData.name.trim(),
        icon: categoryData.icon || '🏠',
        color: categoryData.color || 'blue'
      };
      
      const response = await axios.post(`${API_URL}/categories`, cleanedData);
      setCategories([...categories, response.data]);
      toast({
        title: 'Success',
        description: 'Category added successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      return response.data;
    } catch (error) {
      console.error('Error adding category:', error);
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to add category',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return null;
    }
  };

  const deleteCategory = async (categoryId) => {
    try {
      await axios.delete(`${API_URL}/categories/${categoryId}`);
      setCategories(categories.filter(category => category._id !== categoryId));
      toast({
        title: 'Success',
        description: 'Category deleted successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error deleting category:', error);
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Failed to delete category',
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

              {/* Removed dark mode toggle */}
            </Flex>

            <Box as="main" p="4" ml={{ base: 0, md: '60' }}>
              <Routes>
                <Route path="/" element={<Dashboard expenses={expenses} />} />
                <Route path="/add" element={<ExpenseForm onSubmit={addExpense} categories={categories} onAddCategory={addCategory} />} />
                <Route path="/expenses" element={<ExpenseList expenses={expenses} onDelete={deleteExpense} onEdit={editExpense} />} />
                <Route path="/categories" element={<CategoryView expenses={expenses} categories={categories} onDeleteCategory={deleteCategory} />} />
                <Route path="/reports" element={<Reports expenses={expenses} />} />
              </Routes>
            </Box>
          </Box>
        </Box>
      </Router>
    </ChakraProvider>
  );
}

export default App;