import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import AlbumList from '../components/AlbumList';
import ArtistLinks from '../components/ArtistLinks';
import { discography } from '../data/discography';
import './DiscographyPage.css';

const DiscographyPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Blue Hour Apparitions';
  }, []);

  const handleToggle = (albumSlug: string) => {
    if (slug === albumSlug) {
      navigate('/');
    } else {
      navigate(`/album/${albumSlug}`);
    }
  };

  return (
    <div className="discography-page">
      <Header />
      <main className="discography-page__content">
        <AlbumList
          releases={discography}
          expandedSlug={slug}
          onToggle={handleToggle}
        />
        <ArtistLinks />
      </main>
    </div>
  );
};

export default DiscographyPage;
