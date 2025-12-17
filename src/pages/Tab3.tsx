import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonImg } from '@ionic/react';
import React, { useState, useEffect } from 'react';
import './Tab3.css';

interface ConservPost {
  id: number;
  acf: {
    name: string;
    website: string;
    country: string;
    contact: string;
  }
}

const Tab3: React.FC = () => {

    const [dataset, setDataset] = useState<ConservPost[]>([]);

  const conservURL = "https://dev-cs55-13-0.pantheonsite.io/wp-json/wp/v2/conservation-group";

  useEffect(() => {
    fetch(conservURL)
      .then(response => response.json())
      .then(data => setDataset(data))
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Conservation Groups</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Conservation Groups</IonTitle>
          </IonToolbar>
        </IonHeader>
<IonList>
          {dataset.map((item) => (
            <IonItem lines="inset" key={item.id}>
              <IonLabel>
              <h2>{item.acf.name}</h2>
              <p>Website: {item.acf.website}</p>
              <p>Country of Activity: {item.acf.country}</p>
              <p>Contact: {item.acf.contact}</p>
              </IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
