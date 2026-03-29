import { Button } from './shared/ui/Button/Button';
import styles from './App.module.scss';

function App() {
  return (
    <div className={styles.container}>
      
      <Button color="primary">Primary Button</Button>
      <Button color="outline">Outline Button</Button>
      <Button color="secondary">Secondary (Pink)</Button>
      
      <Button color="primary" cta>CTA Shimmer Button</Button>
      
      <Button color="primary" loading>Loading...</Button>
      <Button color="primary" disabled>Disabled Button</Button>
      
      <Button color="primary" circle>+</Button>

    </div>
  );
}

export default App;