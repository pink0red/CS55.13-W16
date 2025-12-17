import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonItem, IonLabel } from '@ionic/react';
import React, { useState, useEffect } from 'react';
import './Tab1.css';

interface PangolinPost {
  id: number;
  acf: {
    name: string;
    pangolin_image: {url: string};
    species: string;
    location: string;
    'conservation-status': string;
    diet: string;
  }
}

const Tab1: React.FC = () => {

  const [dataset, setDataset] = useState<PangolinPost[]>([]);

  const pangolinURL = "https://dev-cs55-13-0.pantheonsite.io/wp-json/wp/v2/pangolin?acf_format=standard";

  useEffect(() => {
    fetch(pangolinURL)
      .then(response => response.json())
      .then(data => setDataset(data))
  }, []);
  
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Pangolins</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Pangolins</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonList>
          {dataset.map((item) => (
            <IonItem lines="inset" key={item.id}>
              <IonLabel>
              <h4>{item.acf.name}</h4>
              <img src={item.acf.pangolin_image.url}></img>
              <p>Species: {item.acf.species}</p>
              <p>Location: {item.acf.location}</p>
              <p>Conservation Status: {item.acf['conservation-status']}</p>
              <p>Diet: {item.acf.diet}</p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
