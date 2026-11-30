import { useState } from 'react';
import { FlatList, View, StyleSheet, Pressable, TextInput } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigate } from 'react-router-native';
import { useDebounce } from 'use-debounce';

import RepositoryItem from './RepositoryItem';
import useRepositories from '../hooks/useRepositories';
import theme from '../theme';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  header: {
    padding: 15,
  },
  search: {
    backgroundColor: theme.colors.itemBackground,
    borderRadius: 4,
    padding: 12,
    marginBottom: 10,
    fontSize: theme.fontSizes.subheading,
  },
});

// the ordering principles and the query variables they use
const orderings = {
  latest: { orderBy: 'CREATED_AT', orderDirection: 'DESC' },
  highest: { orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' },
  lowest: { orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' },
};

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryListHeader = ({ order, setOrder, keyword, setKeyword }) => (
  <View style={styles.header}>
    <TextInput
      style={styles.search}
      placeholder="Search"
      value={keyword}
      onChangeText={setKeyword}
    />
    <Picker selectedValue={order} onValueChange={(value) => setOrder(value)}>
      <Picker.Item label="Latest repositories" value="latest" />
      <Picker.Item label="Highest rated repositories" value="highest" />
      <Picker.Item label="Lowest rated repositories" value="lowest" />
    </Picker>
  </View>
);

export const RepositoryListContainer = ({
  repositories,
  onPressRepository,
  onEndReached,
  header,
}) => {
  const repositoryNodes = repositories
    ? repositories.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable onPress={() => onPressRepository?.(item.id)}>
          <RepositoryItem repository={item} />
        </Pressable>
      )}
      // an element instead of a component, so that the search field keeps
      // its focus when the list renders again
      ListHeaderComponent={header}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
    />
  );
};

const RepositoryList = () => {
  const [order, setOrder] = useState('latest');
  const [keyword, setKeyword] = useState('');
  const [debouncedKeyword] = useDebounce(keyword, 500);
  const navigate = useNavigate();

  const { repositories, fetchMore } = useRepositories({
    first: 8,
    ...orderings[order],
    searchKeyword: debouncedKeyword,
  });

  return (
    <RepositoryListContainer
      repositories={repositories}
      onPressRepository={(id) => navigate(`/repositories/${id}`)}
      onEndReached={fetchMore}
      header={
        <RepositoryListHeader
          order={order}
          setOrder={setOrder}
          keyword={keyword}
          setKeyword={setKeyword}
        />
      }
    />
  );
};

export default RepositoryList;
