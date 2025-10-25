import React from 'react';
import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Text,
  VStack,
  HStack,
  Badge,
  Progress,
  IconButton,
  useColorModeValue,
  useToast
} from '@chakra-ui/react';
import { DeleteIcon } from '@chakra-ui/icons';

function CategoryView({ expenses, categories, onDeleteCategory }) {
  const toast = useToast();
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  // Calculate totals
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  // Group expenses by category
  const categoryExpenses = expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = {
        total: 0,
        count: 0,
        expenses: []
      };
    }
    acc[expense.category].total += expense.amount;
    acc[expense.category].count += 1;
    acc[expense.category].expenses.push(expense);
    return acc;
  }, {});

  return (
    <Container maxW="container.xl" py={8}>
      <Heading mb={6}>Expenses by Category</Heading>
      
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
        {categories.map((category) => {
          const categoryData = categoryExpenses[category.name] || { total: 0, count: 0, expenses: [] };
          const percentage = totalAmount ? (categoryData.total / totalAmount) * 100 : 0;
          
          return (
            <Box
              key={category.name}
              bg={bgColor}
              p={6}
              rounded="lg"
              shadow="base"
              borderWidth="1px"
              borderColor={borderColor}
            >
              <VStack align="stretch" spacing={4}>
                <HStack justify="space-between">
                  <HStack>
                    <Text fontSize="2xl">{category.icon}</Text>
                    <Heading size="md">{category.name}</Heading>
                  </HStack>
                  <HStack>
                    <Badge colorScheme={category.color} fontSize="sm">
                      {categoryData.count} items
                    </Badge>
                    <IconButton
                      icon={<DeleteIcon />}
                      variant="ghost"
                      colorScheme="red"
                      size="sm"
                      isDisabled={categoryData.count > 0}
                      onClick={() => onDeleteCategory(category._id)}
                      aria-label="Delete category"
                    />
                  </HStack>
                </HStack>
                
                <Box>
                  <Text fontSize="2xl" fontWeight="bold" color={category.color}>
                    ₹{categoryData.total.toLocaleString('en-IN')}
                  </Text>
                  <Text fontSize="sm" color="gray.500">
                    {percentage.toFixed(1)}% of total expenses
                  </Text>
                </Box>
                
                <Progress
                  value={percentage}
                  colorScheme={category.color}
                  size="sm"
                  rounded="full"
                />
                
                <VStack align="stretch" spacing={2}>
                  {categoryData.expenses.slice(0, 3).map((expense) => (
                    <HStack key={expense._id} justify="space-between">
                      <Text fontSize="sm" noOfLines={1}>{expense.title}</Text>
                      <Text fontSize="sm" fontWeight="bold">₹{expense.amount.toLocaleString('en-IN')}</Text>
                    </HStack>
                  ))}
                </VStack>
              </VStack>
            </Box>
          );
        })}
      </SimpleGrid>
    </Container>
  );
}

export default CategoryView;