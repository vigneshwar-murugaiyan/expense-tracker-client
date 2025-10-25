import React, { useState } from 'react';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  VStack,
  HStack,
  useToast,
  InputGroup,
  InputLeftElement,
  Icon,
  Text,
  Textarea,
  useColorModeValue,
  useDisclosure
} from '@chakra-ui/react';
import { FiDollarSign, FiCalendar, FiFile, FiTag } from 'react-icons/fi';
import CategoryForm from './CategoryForm';

function ExpenseForm({ onSubmit, categories = [], onAddCategory }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();
  
  const bgColor = useColorModeValue('white', 'gray.700');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title || !amount || !category || !date) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    const success = await onSubmit({
      title,
      amount: parseFloat(amount),
      category,
      date,
      notes
    });

    if (success) {
      // Reset form
      setTitle('');
      setAmount('');
      setCategory('');
      setDate(new Date().toISOString().split('T')[0]);
      setNotes('');

      toast({
        title: 'Success',
        description: 'Expense added successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  return (
    <Box 
      as="form" 
      onSubmit={handleSubmit} 
      bg={bgColor} 
      p={6} 
      borderRadius="lg" 
      shadow="md" 
      mb={6}
      border="1px"
      borderColor={borderColor}
    >
      <VStack spacing={4}>
        <FormControl isRequired>
          <FormLabel>Title</FormLabel>
          <InputGroup>
            <InputLeftElement pointerEvents="none">
              <Icon as={FiFile} color="gray.500" />
            </InputLeftElement>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter expense title"
            />
          </InputGroup>
        </FormControl>

        <HStack width="full" spacing={4}>
          <FormControl isRequired>
            <FormLabel>Amount</FormLabel>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <Icon as={FiDollarSign} color="gray.500" />
              </InputLeftElement>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                min="0"
                step="0.01"
              />
            </InputGroup>
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Date</FormLabel>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <Icon as={FiCalendar} color="gray.500" />
              </InputLeftElement>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </InputGroup>
          </FormControl>
        </HStack>

        <FormControl isRequired>
          <FormLabel>Category</FormLabel>
          <HStack>
            <Box flex="1">
              <InputGroup>
                <InputLeftElement pointerEvents="none">
                  <Icon as={FiTag} color="gray.500" />
                </InputLeftElement>
                <Select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Select category"
                  pl={10}
                >
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat.name}>
                      {cat.icon} {cat.name}
                    </option>
                  ))}
                </Select>
              </InputGroup>
            </Box>
            <Button
              colorScheme="blue"
              variant="ghost"
              onClick={onOpen}
            >
              + New Category
            </Button>
          </HStack>
        </FormControl>

        <FormControl>
          <FormLabel>Notes</FormLabel>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add any additional notes (optional)"
            size="sm"
            resize="vertical"
          />
        </FormControl>

        <Text fontSize="sm" color="gray.500" alignSelf="flex-start">
          * Required fields
        </Text>

        <Button
          type="submit"
          colorScheme="teal"
          w="full"
          size="lg"
          leftIcon={<FiDollarSign />}
        >
          Add Expense
        </Button>
      </VStack>

      <CategoryForm
        isOpen={isOpen}
        onClose={() => {
          onClose();
          // If category creation failed, reset the category select
          if (!category) {
            setCategory('');
          }
        }}
        onSubmit={async (categoryData) => {
          try {
            const result = await onAddCategory(categoryData);
            if (result && result.name) {
              setCategory(result.name);
              onClose();
              return result;
            }
            return null;
          } catch (error) {
            console.error('Error adding category:', error);
            toast({
              title: 'Error',
              description: error?.response?.data?.message || 'Failed to add category',
              status: 'error',
              duration: 3000,
              isClosable: true,
            });
            return null;
          }
        }}
      />
    </Box>
  );
}

export default ExpenseForm;