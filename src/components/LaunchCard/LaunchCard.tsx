import { Card, Image, Text, Button, Group } from "@mantine/core";
import classes from "./LaunchCard.module.scss";

export function LaunchCard({ launch, onOpen }: any) {
  return (
    <Card
      shadow="sm"
      padding="md"
      radius="md"
      withBorder
      className={classes.card}
    >
      <Card.Section className={classes.imageSection}>
        {launch.links.mission_patch_small ? (
          <Image
            src={launch.links.mission_patch_small}
            height={160}
            alt={launch.mission_name}
            fit="contain"
          />
        ) : (
          <div style={{ height: 160, display: "flex", alignItems: "center" }}>
            <Text c="dimmed">No Image</Text>
          </div>
        )}
      </Card.Section>

      <Group justify="space-between" mt="md" mb="xs">
        <Text fw={500}>{launch.mission_name}</Text>
      </Group>

      <Text size="sm" c="dimmed" mb="md">
        Rocket: {launch.rocket.rocket_name}
      </Text>

      <Button
        fullWidth
        radius="md"
        className={classes.btn}
        onClick={() => onOpen(launch)}
      >
        See more
      </Button>
    </Card>
  );
}
