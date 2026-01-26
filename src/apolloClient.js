// src/apolloClient.js
import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

const httpLink = createHttpLink({
  uri: '/graphql', // عدل حسب سيرفرك
});

const authLink = setContext((_, { headers }) => {
  const lang = localStorage.getItem('selectedLang') || 'ar';
  return {
    headers: {
      ...headers,
      'store': lang, // هيدر اللغة للماجنتو
    }
  };
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export default client;
