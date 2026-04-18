import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, FlatList, ActivityIndicator } from 'react-native';
import React, { useState } from 'react';

const Setting = () => {
  const [username, setUsername] = useState('');
  const [data, setData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);

  const getUser = async () => {
    try {
      setLoading(true);

      const userRes = await fetch(`https://api.github.com/users/${username}`);
      const userData = await userRes.json();

      const repoRes = await fetch(userData.repos_url);
      const repoData = await repoRes.json();

      setData(userData);
      setRepos(repoData);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      
      {/* Input */}
      <Text style={styles.title}>GitHub Finder</Text>

      <TextInput
        style={styles.input}
        value={username}
        onChangeText={setUsername}
        placeholder="Enter GitHub username"
        placeholderTextColor="#aaa"
      />

      <TouchableOpacity style={styles.button} onPress={getUser}>
        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>

      {/* Loading */}
      {loading && <ActivityIndicator size="large" color="#000" />}

      {/* Profile */}
      {data && (
        <View style={styles.card}>
          <Image source={{ uri: data.avatar_url }} style={styles.avatar} />
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.username}>@{data.login}</Text>
          <Text style={styles.bio}>{data.bio}</Text>

          <View style={styles.stats}>
            <Text>Repos: {data.public_repos}</Text>
            <Text>Followers: {data.followers}</Text>
          </View>
        </View>
      )}

      {/* Repos */}
      <FlatList
        data={repos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.repoCard}>
            <Text style={styles.repoName}>{item.name}</Text>
            <Text style={styles.repoDesc}>{item.description}</Text>
          </View>
        )}
      />

    </View>
  );
};

export default Setting;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#000',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 15,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  username: {
    color: 'gray',
  },
  bio: {
    textAlign: 'center',
    marginVertical: 10,
  },
  stats: {
    flexDirection: 'row',
    gap: 15,
  },
  repoCard: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  repoName: {
    fontWeight: 'bold',
  },
  repoDesc: {
    color: 'gray',
  },
});