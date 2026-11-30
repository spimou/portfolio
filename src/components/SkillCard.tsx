import { Box, Flex, Heading, List, Text } from '@chakra-ui/react'

export interface SkillGroup {
  label?: string
  items: string[]
}

export interface Skill {
  title: string
  groups: SkillGroup[]
}

function SkillCard({ title, groups }: Skill) {
  return (
    <Flex
      direction="column"
      gap="3"
      p="4"
      bg="bg.panel"
      border="1px solid"
      borderColor="border"
    >
      <Heading as="h2" fontSize="lg" color="brand.secondary">
        {title}
      </Heading>
      {groups.map(({ label, items }) => (
        <Box key={label ?? title}>
          {label && (
            <Text color="fg.muted" fontSize="xs" textTransform="uppercase" mb="1">
              {label}
            </Text>
          )}
          <List.Root ps="5" gap="1" fontSize="sm" _marker={{ color: 'brand.accent' }}>
            {items.map((item) => (
              <List.Item key={item}>{item}</List.Item>
            ))}
          </List.Root>
        </Box>
      ))}
    </Flex>
  )
}

export default SkillCard
