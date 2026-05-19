import React, { useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Heart, MessageCircle, Download, Share2, X } from 'lucide-react-native';
import Comentario from './Comentario';
export default function CardFeed({ post }) {
  const { user, group, content, timestamp, likes, comments, downloads } = post;
  const tags = [post.subject, post.type, post.semester, post.professor];
  const [isComentario, setIsComentario] = useState(false)

  if (isComentario) {
    return (
      <View style={styles.cardContainer}>
        <TouchableOpacity
          style={styles.botaoFechar}
          onPress={() => setIsComentario(false)}
        >
          <X size={20} color="#3b4b6b" />
          <Text style={{ color: '#3b4b6b', marginLeft: 5, fontWeight: 'bold' }}>Fechar</Text>
        </TouchableOpacity>

        <Comentario />
      </View>
    );
  }



  return (
    <View style={styles.cardContainer}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.avatar}>
          <Text style={styles.avatarText}>{user.avatar}</Text>
        </TouchableOpacity>

        <View style={styles.headerTextContainer}>
          <TouchableOpacity>
            <Text style={styles.group}>{group}</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.name}>{user.name}</Text>
          </TouchableOpacity>
          <Text style={styles.subtitle}>{user.course} • {timestamp}</Text>
        </View>
      </View>
      <View style={styles.contentWrapper}>
        <TouchableOpacity style={styles.contentTouchable}>
          <Text style={styles.title}>{content}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contentDownloadButton}>
          <Download size={22} color="#1c1e21" />
        </TouchableOpacity>
      </View>

      <View style={styles.tagsContainer}>
        {tags.map((tag, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

      <View style={styles.divider} />

      <View style={styles.footer}>
        <View style={styles.leftActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Heart size={20} color="#555" />
            <Text style={styles.actionText}>{likes}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}
            onPress={() => setIsComentario(true)}>
            <MessageCircle size={20} color="#555" />
            <Text style={styles.actionText}>{comments}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Download size={20} color="#555" />
            <Text style={styles.actionText}>{downloads}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.shareButton}>
          <Share2 size={20} color="#555" />
        </TouchableOpacity>
      </View>

    </View>
  );
}


const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  header: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#3b4b6b',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  headerTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  group: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0056b3',
    marginBottom: 2,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1c1e21',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 13,
    color: '#65676b',
  },
  contentWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  contentTouchable: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1c1e21',
  },
  contentDownloadButton: {
    padding: 8,
    backgroundColor: '#F0F2F5',
    borderRadius: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
    gap: 8,
  },
  tag: {
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  tagText: {
    fontSize: 13,
    color: '#1c1e21',
    fontWeight: '400',
  },
  divider: {
    height: 1,
    backgroundColor: '#EAEAEA',
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  actionText: {
    marginLeft: 6,
    fontSize: 15,
    color: '#555',
  },
  shareButton: {
    padding: 4,
  },
  botaoFechar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  }
});