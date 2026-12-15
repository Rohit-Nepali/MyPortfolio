import { JourneyCanvas } from '@/components/home/JourneyCanvas';
import { JourneyExperience } from '@/components/home/JourneyExperience';

export default function HomePage() {
  return (
    <JourneyExperience>
      <JourneyCanvas />
    </JourneyExperience>
  );
}
