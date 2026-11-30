import { Flex, Heading, Link, Text } from '@chakra-ui/react'
import PageSection from '../components/PageSection'
import PageArticle from '../components/PageArticle'
import { Link as RouterLink } from 'react-router'

 

function PoCPage() {
  return (
    <Flex direction="column">
      <PageSection>

        <PageArticle gap="4">
          <Heading as="h1">// Excavation Inspector</Heading>
          <Text  >
            Many GIS applications, including those for archaeological excavations,
            face the issue of <Text as="i" color="brand.secondary">overlapping polygons</Text>, where their shapes, order and positions are
            <Text as="i" color="brand.secondary"> difficult to identify</Text>.
            I address this by <Text as="i" color="brand.secondary">extruding the selected polygons</Text>, allowing them to examine each polygon's shape,
            position and additional information.
          </Text> 
          <Link asChild color="brand.accent" alignSelf="flex-end">
            <RouterLink to="/excavation">Explore the Prototype →</RouterLink>
          </Link>
        </PageArticle>

        <PageArticle gap="4">
          <Heading as="h1">// Cargo Platform</Heading>
          <Text  >
            Many logistics and cargo tracking platforms track shipments as a single unit.
            In reality, <Text as="i" color="brand.secondary">shipments can change composition</Text> throughout their journey:
            containers are loaded onto ships,
            trailers are left at ports, and pallets are unloaded and stored along a truck's route.
          </Text>
          <Text >
            I suggest a visual representation of this reality by <Text as="i" color="brand.secondary">separating a shipment from its individual parts</Text>,
            stops and route.
            The <Text as="i" color="brand.secondary">relationships</Text> between these parts remain <Text as="i" color="brand.secondary">visible at every stage</Text>,
            while each change is recorded as a new event,
            allowing <Text as="i" color="brand.secondary">alerts</Text> to be triggered when specific changes occur.
          </Text>
          <Text alignSelf="flex-end">
            <small>Opens Figma Prototype in new tab. For desktop only</small>
          </Text>

          <Link
            href="https://www.figma.com/proto/qOploGmM5zC3ufnhEQPOQL/cargo-platform?node-id=55311-782&p=f&t=sEtO2bEo6AlVTGt7-1&scaling=contain&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=55311%3A782"
            target="_blank"
            rel="noreferrer"
            color="brand.accent"
            alignSelf="flex-end"
          >
            Explore the Prototype →
          </Link>
        </PageArticle>

      </PageSection>
    </Flex>
  )
}

export default PoCPage
