import React, { useState } from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  IconButton,
  Badge,
  Heading,
  Input,
  Select,
  useColorModeValue,
  Flex,
  useToast,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  Button,
  InputGroup,
  InputLeftElement
} from '@chakra-ui/react';
import { DeleteIcon, EditIcon, SearchIcon } from '@chakra-ui/icons';

function ExpenseList({ expenses, onDelete, onEdit }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState(null);
  const toast = useToast();
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const hoverBgColor = useColorModeValue('gray.50', 'gray.800');

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleDelete = (expense) => {
    setExpenseToDelete(expense);
    setIsDeleteAlertOpen(true);
  };

  const confirmDelete = () => {
    onDelete(expenseToDelete._id);
    setIsDeleteAlertOpen(false);
    toast({
      title: 'Expense deleted',
      description: 'The expense has been successfully deleted.',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  const filteredExpenses = expenses
    .filter(expense => 
      expense.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.category.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(expense => 
      filterCategory ? expense.category === filterCategory : true
    )
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const categories = [...new Set(expenses.map(expense => expense.category))];
  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <Box bg={bgColor} p={6} borderRadius="lg" shadow="md" border="1px" borderColor={borderColor}>
      <Heading size="md" mb={6} color={useColorModeValue('teal.600', 'teal.200')}>
        Expense History
      </Heading>

      <VStack spacing={4} mb={6}>
        <HStack width="full" spacing={4}>
          <InputGroup>
            <InputLeftElement pointerEvents="none">
              <SearchIcon color="gray.400" />
            </InputLeftElement>
            <Input
              placeholder="Search expenses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
          <Select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            placeholder="All Categories"
            maxW="200px"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </Select>
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            maxW="150px"
          >
            <option value="date">Date</option>
            <option value="amount">Amount</option>
            <option value="title">Title</option>
            <option value="category">Category</option>
          </Select>
        </HStack>
      </VStack>

      <Text mb={4} fontWeight="bold" color={useColorModeValue('gray.600', 'gray.300')}>
        Total: ₹{totalAmount.toLocaleString('en-IN')}
      </Text>
      <VStack spacing={4} align="stretch">
        {filteredExpenses.length === 0 ? (
          <Text textAlign="center" color="gray.500">
            {searchTerm || filterCategory ? 'No matching expenses found.' : 'No expenses found. Add one above!'}
          </Text>
        ) : (
          filteredExpenses.map((expense) => (
            <Box
              key={expense._id}
              p={4}
              bg={hoverBgColor}
              borderRadius="lg"
              borderWidth="1px"
              borderColor={borderColor}
              transition="all 0.2s"
              _hover={{ 
                transform: 'translateY(-2px)',
                shadow: 'md',
                borderColor: 'teal.500'
              }}
            >
              <HStack justify="space-between" align="start">
                <VStack align="start" spacing={2}>
                  <HStack>
                    <Text fontWeight="bold" fontSize="lg">
                      {expense.title}
                    </Text>
                    <Badge colorScheme="teal" fontSize="sm">
                      {expense.category}
                    </Badge>
                  </HStack>
                  <Text fontSize="sm" color="gray.500">
                    {formatDate(expense.date)}
                  </Text>
                  {expense.notes && (
                    <Text fontSize="sm" color="gray.500" noOfLines={2}>
                      {expense.notes}
                    </Text>
                  )}
                </VStack>
                <Flex direction="column" align="flex-end">
                  <Text 
                    fontWeight="bold" 
                    fontSize="lg"
                    color="teal.500"
                  >
                    ₹{expense.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </Text>
                  <HStack mt={2}>
                    <IconButton
                      icon={<EditIcon />}
                      colorScheme="blue"
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(expense)}
                      aria-label="Edit expense"
                    />
                    <IconButton
                      icon={<DeleteIcon />}
                      colorScheme="red"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(expense)}
                      aria-label="Delete expense"
                    />
                  </HStack>
                </Flex>
              </HStack>
            </Box>
          ))
        )}
      </VStack>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        isOpen={isDeleteAlertOpen}
        leastDestructiveRef={undefined}
        onClose={() => setIsDeleteAlertOpen(false)}
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              Delete Expense
            </AlertDialogHeader>

            <AlertDialogBody>
              Are you sure you want to delete this expense? This action cannot be undone.
            </AlertDialogBody>

            <AlertDialogFooter>
              <Button onClick={() => setIsDeleteAlertOpen(false)}>
                Cancel
              </Button>
              <Button colorScheme="red" onClick={confirmDelete} ml={3}>
                Delete
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </Box>
  );
}

export default ExpenseList;