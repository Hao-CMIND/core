<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CCard style="width: 18rem">
      <CCardImage orientation="top" :src="vueImg" />
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText
          >Some quick example text to build on the card title and make up the bulk of the card's
          content.</CCardText
        >
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h2 id="content-types">Content types</h2>
  <h3 id="body">Body</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CCard>
      <CCardBody> This is some text within a card body. </CCardBody>
    </CCard>
  </TestDocCard>
  <h3 id="titles-text-and-links">Titles, text, and links</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CCard style="width: 18rem">
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardSubtitle class="mb-2 text-body-secondary">Card subtitle</CCardSubtitle>
        <CCardText
          >Some quick example text to build on the card title and make up the bulk of the card's
          content.</CCardText
        >
        <CCardLink href="#">Card link</CCardLink>
        <CCardLink href="#">Another link</CCardLink>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h3 id="images">Images</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CCard style="width: 18rem">
      <CCardImage orientation="top" :src="vueImg" />
      <CCardBody>
        <CCardText
          >Some quick example text to build on the card title and make up the bulk of the card's
          content.</CCardText
        >
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h3 id="list-groups">List groups</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <CCard style="width: 18rem">
      <CListGroup flush>
        <CListGroupItem>Cras justo odio</CListGroupItem>
        <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
        <CListGroupItem>Vestibulum at eros</CListGroupItem>
      </CListGroup>
    </CCard>
  </TestDocCard>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CCard style="width: 18rem">
      <CCardHeader>Header</CCardHeader>
      <CListGroup flush>
        <CListGroupItem>Cras justo odio</CListGroupItem>
        <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
        <CListGroupItem>Vestibulum at eros</CListGroupItem>
      </CListGroup>
    </CCard>
  </TestDocCard>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CCard style="width: 18rem">
      <CListGroup flush>
        <CListGroupItem>Cras justo odio</CListGroupItem>
        <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
        <CListGroupItem>Vestibulum at eros</CListGroupItem>
      </CListGroup>
      <CCardFooter>Footer</CCardFooter>
    </CCard>
  </TestDocCard>
  <h3 id="kitchen-sink">Kitchen sink</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CCard style="width: 18rem">
      <CCardImage orientation="top" :src="vueImg" />
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText
          >Some quick example text to build on the card title and make up the bulk of the card's
          content.</CCardText
        >
      </CCardBody>
      <CListGroup flush>
        <CListGroupItem>Cras justo odio</CListGroupItem>
        <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
        <CListGroupItem>Vestibulum at eros</CListGroupItem>
      </CListGroup>
      <CCardBody>
        <CCardLink href="#">Card link</CCardLink>
        <CCardLink href="#">Another link</CCardLink>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h3 id="header-and-footer">Header and footer</h3>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CCard>
      <CCardHeader>Header</CCardHeader>
      <CCardBody>
        <CCardTitle>Special title treatment</CCardTitle>
        <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CCard>
      <CCardHeader as="h5">Header</CCardHeader>
      <CCardBody>
        <CCardTitle>Special title treatment</CCardTitle>
        <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CCard>
      <CCardHeader>Quote</CCardHeader>
      <CCardBody>
        <blockquote class="blockquote mb-0">
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
          <footer class="blockquote-footer">
            Someone famous in <cite title="Source Title">Source Title</cite>
          </footer>
        </blockquote>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <CCard class="text-center">
      <CCardHeader>Header</CCardHeader>
      <CCardBody>
        <CCardTitle>Special title treatment</CCardTitle>
        <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
      <CCardFooter class="text-body-secondary">2 days ago</CCardFooter>
    </CCard>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <h3 id="using-grid-markup">Using grid markup</h3>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <CRow>
      <CCol :sm="6">
        <CCard>
          <CCardBody>
            <CCardTitle>Special title treatment</CCardTitle>
            <CCardText
              >With supporting text below as a natural lead-in to additional content.</CCardText
            >
            <CButton color="primary" href="#">Go somewhere</CButton>
          </CCardBody>
        </CCard>
      </CCol>
      <CCol :sm="6">
        <CCard>
          <CCardBody>
            <CCardTitle>Special title treatment</CCardTitle>
            <CCardText
              >With supporting text below as a natural lead-in to additional content.</CCardText
            >
            <CButton color="primary" href="#">Go somewhere</CButton>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  </TestDocCard>
  <h3 id="using-utilities">Using utilities</h3>
  <TestDocCard :code="example14Code" :pug-code="example14PugCode">
    <CCard class="w-75">
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
    <CCard class="w-50">
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h3 id="using-custom-css">Using custom CSS</h3>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <CCard style="width: 18rem">
      <CCardBody>
        <CCardTitle>Special title treatment</CCardTitle>
        <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h2 id="text-alignment">Text alignment</h2>
  <TestDocCard :code="example16Code" :pug-code="example16PugCode">
    <CCard style="width: 18rem">
      <CCardBody>
        <CCardTitle>Special title treatment</CCardTitle>
        <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
    <CCard class="text-center" style="width: 18rem">
      <CCardBody>
        <CCardTitle>Special title treatment</CCardTitle>
        <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
    <CCard class="text-end" style="width: 18rem">
      <CCardBody>
        <CCardTitle>Special title treatment</CCardTitle>
        <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h2 id="navigation">Navigation</h2>
  <TestDocCard :code="example17Code" :pug-code="example17PugCode">
    <CCard class="text-center">
      <CCardHeader>
        <CNav variant="tabs" class="card-header-tabs">
          <CNavItem>
            <CNavLink href="#" active> Active </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#"> Link </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#" disabled> Disabled </CNavLink>
          </CNavItem>
        </CNav>
      </CCardHeader>
      <CCardBody>
        <CCardTitle>Special title treatment</CCardTitle>
        <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <TestDocCard :code="example18Code" :pug-code="example18PugCode">
    <CCard class="text-center">
      <CCardHeader>
        <CNav variant="pills" class="card-header-pills">
          <CNavItem>
            <CNavLink href="#" active> Active </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#"> Link </CNavLink>
          </CNavItem>
          <CNavItem>
            <CNavLink href="#" disabled> Disabled </CNavLink>
          </CNavItem>
        </CNav>
      </CCardHeader>
      <CCardBody>
        <CCardTitle>Special title treatment</CCardTitle>
        <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
        <CButton color="primary" href="#">Go somewhere</CButton>
      </CCardBody>
    </CCard>
  </TestDocCard>
  <h2 id="images-2">Images</h2>
  <h3 id="image-caps">Image caps</h3>
  <TestDocCard :code="example19Code" :pug-code="example19PugCode">
    <CCard class="mb-3">
      <CCardImage orientation="top" :src="vueImg" />
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText
          >This is a wider card with supporting text below as a natural lead-in to additional content.
          This content is a little bit longer.</CCardText
        >
        <CCardText><small class="text-body-secondary">Last updated 3 mins ago</small></CCardText>
      </CCardBody>
    </CCard>
    <CCard class="mb-3">
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText
          >This is a wider card with supporting text below as a natural lead-in to additional content.
          This content is a little bit longer.</CCardText
        >
        <CCardText><small class="text-body-secondary">Last updated 3 mins ago</small></CCardText>
      </CCardBody>
      <CCardImage orientation="bottom" :src="vueImg" />
    </CCard>
  </TestDocCard>
  <h3 id="image-overlays">Image overlays</h3>
  <TestDocCard :code="example20Code" :pug-code="example20PugCode">
    <CCard class="mb-3 bg-dark text-white">
      <CCardImage :src="vueImg" />
      <CCardImageOverlay>
        <CCardTitle>Card title</CCardTitle>
        <CCardText
          >This is a wider card with supporting text below as a natural lead-in to additional content.
          This content is a little bit longer.</CCardText
        >
        <CCardText>Last updated 3 mins ago</CCardText>
      </CCardImageOverlay>
    </CCard>
  </TestDocCard>
  <h2 id="horizontal">Horizontal</h2>
  <TestDocCard :code="example21Code" :pug-code="example21PugCode">
    <CCard class="mb-3" style="max-width: 540px">
      <CRow class="g-0">
        <CCol :md="4">
          <CImage class="rounded-start" fluid :src="vueImg" />
        </CCol>
        <CCol :md="8">
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This content is a little bit longer.</CCardText
            >
            <CCardText><small class="text-body-secondary">Last updated 3 mins ago</small></CCardText>
          </CCardBody>
        </CCol>
      </CRow>
    </CCard>
  </TestDocCard>
  <h2 id="card-styles">Card styles</h2>
  <h3 id="background-and-color">Background and color</h3>
  <TestDocCard :code="example22Code" :pug-code="example22PugCode">
    <template
      v-for="item in [
        { color: 'primary', textColor: 'white' },
        { color: 'secondary', textColor: 'white' },
        { color: 'success', textColor: 'white' },
        { color: 'danger', textColor: 'white' },
        { color: 'warning' },
        { color: 'info', textColor: 'white' },
        { color: 'light' },
        { color: 'dark', textColor: 'white' },
      ]"
      :key="item.color"
    >
      <CCard :color="item.color" :text-color="item.textColor" class="mb-3" style="max-width: 18rem">
        <CCardHeader>Header</CCardHeader>
        <CCardBody>
          <CCardTitle>{{ item.color }} card title</CCardTitle>
          <CCardText
            >Some quick example text to build on the card title and make up the bulk of the card's
            content.</CCardText
          >
        </CCardBody>
      </CCard>
    </template>
  </TestDocCard>
  <TestDocCard :code="example23Code" :pug-code="example23PugCode">
    <template
      v-for="item in [
        { color: 'primary' },
        { color: 'secondary' },
        { color: 'success' },
        { color: 'danger' },
        { color: 'warning' },
        { color: 'info' },
        { color: 'light' },
        { color: 'dark' },
      ]"
      :key="item.color"
    >
      <CCard :text-bg-color="item.color" class="mb-3" style="max-width: 18rem">
        <CCardHeader>Header</CCardHeader>
        <CCardBody>
          <CCardTitle>{{ item.color }} card title</CCardTitle>
          <CCardText
            >Some quick example text to build on the card title and make up the bulk of the card's
            content.</CCardText
          >
        </CCardBody>
      </CCard>
    </template>
  </TestDocCard>
  <h3 id="border">Border</h3>
  <TestDocCard :code="example24Code" :pug-code="example24PugCode">
    <template
      v-for="item in [
        { color: 'primary', textColor: 'primary' },
        { color: 'secondary', textColor: 'secondary' },
        { color: 'success', textColor: 'success' },
        { color: 'danger', textColor: 'danger' },
        { color: 'warning', textColor: 'warning' },
        { color: 'info', textColor: 'info' },
        { color: 'light' },
        { color: 'dark' },
      ]"
      :key="item.color"
    >
      <CCard
        :text-color="item.textColor"
        class="mb-3"
        :class="'border-' + item.color"
        style="max-width: 18rem"
      >
        <CCardHeader>Header</CCardHeader>
        <CCardBody>
          <CCardTitle>{{ item.color }} card title</CCardTitle>
          <CCardText
            >Some quick example text to build on the card title and make up the bulk of the card's
            content.</CCardText
          >
        </CCardBody>
      </CCard>
    </template>
  </TestDocCard>
  <h3 id="top-border">Top border</h3>
  <TestDocCard :code="example25Code" :pug-code="example25PugCode">
    <template
      v-for="item in [
        { color: 'primary', textColor: 'primary' },
        { color: 'secondary', textColor: 'secondary' },
        { color: 'success', textColor: 'success' },
        { color: 'danger', textColor: 'danger' },
        { color: 'warning', textColor: 'warning' },
        { color: 'info', textColor: 'info' },
        { color: 'light' },
        { color: 'dark' },
      ]"
      :key="item.color"
    >
      <CCard
        :text-color="item.textColor"
        class="mb-3 border-top-3"
        :class="'border-top-' + item.color"
        style="max-width: 18rem"
      >
        <CCardHeader>Header</CCardHeader>
        <CCardBody>
          <CCardTitle>{{ item.color }} card title</CCardTitle>
          <CCardText
            >Some quick example text to build on the card title and make up the bulk of the card's
            content.</CCardText
          >
        </CCardBody>
      </CCard>
    </template>
  </TestDocCard>
  <h2 id="card-layout">Card layout</h2>
  <h3 id="card-groups">Card groups</h3>
  <TestDocCard :code="example26Code" :pug-code="example26PugCode">
    <CCardGroup>
      <CCard>
        <CCardImage orientation="top" :src="vueImg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
          <CCardText><small class="text-body-secondary">Last updated 3 mins ago</small></CCardText>
        </CCardBody>
      </CCard>
      <CCard>
        <CCardImage orientation="top" :src="vueImg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This card has supporting text below as a natural lead-in to additional
            content.</CCardText
          >
          <CCardText><small class="text-body-secondary">Last updated 3 mins ago</small></CCardText>
        </CCardBody>
      </CCard>
      <CCard>
        <CCardImage orientation="top" :src="vueImg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This card has even longer content than the first to show that equal height
            action.</CCardText
          >
          <CCardText><small class="text-body-secondary">Last updated 3 mins ago</small></CCardText>
        </CCardBody>
      </CCard>
    </CCardGroup>
  </TestDocCard>
  <TestDocCard :code="example27Code" :pug-code="example27PugCode">
    <CCardGroup>
      <CCard>
        <CCardImage orientation="top" :src="vueImg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
        </CCardBody>
        <CCardFooter><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter>
      </CCard>
      <CCard>
        <CCardImage orientation="top" :src="vueImg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This card has supporting text below as a natural lead-in to additional
            content.</CCardText
          >
        </CCardBody>
        <CCardFooter><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter>
      </CCard>
      <CCard>
        <CCardImage orientation="top" :src="vueImg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This card has even longer content than the first to show that equal height
            action.</CCardText
          >
        </CCardBody>
        <CCardFooter><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter>
      </CCard>
    </CCardGroup>
  </TestDocCard>
  <h3 id="grid-cards">Grid cards</h3>
  <TestDocCard :code="example28Code" :pug-code="example28PugCode">
    <CRow :xs="{ cols: 1, gutter: 4 }" :md="{ cols: 2 }">
      <CCol xs>
        <CCard>
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This content is a little bit longer.</CCardText
            >
          </CCardBody>
          <CCardFooter
            ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
          >
        </CCard>
      </CCol>
      <CCol xs>
        <CCard>
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This content is a little bit longer.</CCardText
            >
          </CCardBody>
          <CCardFooter
            ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
          >
        </CCard>
      </CCol>
      <CCol xs>
        <CCard>
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This content is a little bit longer.</CCardText
            >
          </CCardBody>
          <CCardFooter
            ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
          >
        </CCard>
      </CCol>
      <CCol xs>
        <CCard>
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This content is a little bit longer.</CCardText
            >
          </CCardBody>
          <CCardFooter
            ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
          >
        </CCard>
      </CCol>
    </CRow>
  </TestDocCard>
  <TestDocCard :code="example29Code" :pug-code="example29PugCode">
    <CRow :xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }">
      <CCol xs>
        <CCard>
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This content is a little bit longer.</CCardText
            >
          </CCardBody>
          <CCardFooter
            ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
          >
        </CCard>
      </CCol>
      <CCol xs>
        <CCard>
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This content is a little bit longer.</CCardText
            >
          </CCardBody>
          <CCardFooter
            ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
          >
        </CCard>
      </CCol>
      <CCol xs>
        <CCard>
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This content is a little bit longer.</CCardText
            >
          </CCardBody>
          <CCardFooter
            ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
          >
        </CCard>
      </CCol>
      <CCol xs>
        <CCard>
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This content is a little bit longer.</CCardText
            >
          </CCardBody>
          <CCardFooter
            ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
          >
        </CCard>
      </CCol>
    </CRow>
  </TestDocCard>
  <TestDocCard :code="example30Code" :pug-code="example30PugCode">
    <CRow :xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }">
      <CCol xs>
        <CCard class="h-100">
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This content is a little bit longer.</CCardText
            >
          </CCardBody>
        </CCard>
      </CCol>
      <CCol xs>
        <CCard class="h-100">
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This card has supporting text below as a natural lead-in to additional
              content.</CCardText
            >
          </CCardBody>
        </CCard>
      </CCol>
      <CCol xs>
        <CCard class="h-100">
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This card has even longer content than the first to show that equal height
              action.</CCardText
            >
          </CCardBody>
        </CCard>
      </CCol>
      <CCol xs>
        <CCard class="h-100">
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This content is a little bit longer.</CCardText
            >
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  </TestDocCard>
  <TestDocCard :code="example31Code" :pug-code="example31PugCode">
    <CRow :xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }">
      <CCol xs>
        <CCard class="h-100">
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This content is a little bit longer.</CCardText
            >
          </CCardBody>
          <CCardFooter
            ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
          >
        </CCard>
      </CCol>
      <CCol xs>
        <CCard class="h-100">
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This card has supporting text below as a natural lead-in to additional
              content.</CCardText
            >
          </CCardBody>
          <CCardFooter
            ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
          >
        </CCard>
      </CCol>
      <CCol xs>
        <CCard class="h-100">
          <CCardImage orientation="top" :src="vueImg" />
          <CCardBody>
            <CCardTitle>Card title</CCardTitle>
            <CCardText
              >This is a wider card with supporting text below as a natural lead-in to additional
              content. This card has even longer content than the first to show that equal height
              action.</CCardText
            >
          </CCardBody>
          <CCardFooter
            ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
          >
        </CCard>
      </CCol>
    </CRow>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import vueImg from '@/assets/vue.jpg'
import CCard from '@/coreui/components/CCard.vue'
import CCardImage from '@/coreui/components/CCardImage.vue'
import CCardBody from '@/coreui/components/CCardBody.vue'
import CCardTitle from '@/coreui/components/CCardTitle.vue'
import CCardText from '@/coreui/components/CCardText.vue'
import CButton from '@/coreui/components/CButton.vue'
import CCardSubtitle from '@/coreui/components/CCardSubtitle.vue'
import CCardLink from '@/coreui/components/CCardLink.vue'
import CListGroup from '@/coreui/components/CListGroup.vue'
import CListGroupItem from '@/coreui/components/CListGroupItem.vue'
import CCardHeader from '@/coreui/components/CCardHeader.vue'
import CCardFooter from '@/coreui/components/CCardFooter.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'
import CNav from '@/coreui/components/CNav.vue'
import CNavItem from '@/coreui/components/CNavItem.vue'
import CNavLink from '@/coreui/components/CNavLink.vue'
import CCardImageOverlay from '@/coreui/components/CCardImageOverlay.vue'
import CImage from '@/coreui/components/CImage.vue'
import CCardGroup from '@/coreui/components/CCardGroup.vue'

// ---- example code: generated verbatim from doc/card.md; do not edit by hand ----
const example1Code = `<template>
  <CCard style="width: 18rem">
    <CCardImage orientation="top" src="/assets/img/vue.jpg" />
    <CCardBody>
      <CCardTitle>Card title</CCardTitle>
      <CCardText
        >Some quick example text to build on the card title and make up the bulk of the card's
        content.</CCardText
      >
      <CButton color="primary" href="#">Go somewhere</CButton>
    </CCardBody>
  </CCard>
</template>

<script setup>
import { CCard, CCardImage, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CCard(style="width: 18rem")
    CCardImage(orientation="top" src="/assets/img/vue.jpg")
    CCardBody
      CCardTitle Card title
      CCardText Some quick example text to build on the card title and make up the bulk of the card's content.
      CButton(color="primary" href="#") Go somewhere
</template>

<script setup>
import { CCard, CCardImage, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CCard>
    <CCardBody> This is some text within a card body. </CCardBody>
  </CCard>
</template>

<script setup>
import { CCard, CCardBody } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CCard
    CCardBody This is some text within a card body.
</template>

<script setup>
import { CCard, CCardBody } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CCard style="width: 18rem">
    <CCardBody>
      <CCardTitle>Card title</CCardTitle>
      <CCardSubtitle class="mb-2 text-body-secondary">Card subtitle</CCardSubtitle>
      <CCardText
        >Some quick example text to build on the card title and make up the bulk of the card's
        content.</CCardText
      >
      <CCardLink href="#">Card link</CCardLink>
      <CCardLink href="#">Another link</CCardLink>
    </CCardBody>
  </CCard>
</template>

<script setup>
import { CCard, CCardBody, CCardTitle, CCardSubtitle, CCardText, CCardLink } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CCard(style="width: 18rem")
    CCardBody
      CCardTitle Card title
      CCardSubtitle.mb-2.text-body-secondary Card subtitle
      CCardText Some quick example text to build on the card title and make up the bulk of the card's content.
      CCardLink(href="#") Card link
      CCardLink(href="#") Another link
</template>

<script setup>
import { CCard, CCardBody, CCardTitle, CCardSubtitle, CCardText, CCardLink } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CCard style="width: 18rem">
    <CCardImage orientation="top" src="/assets/img/vue.jpg" />
    <CCardBody>
      <CCardText
        >Some quick example text to build on the card title and make up the bulk of the card's
        content.</CCardText
      >
    </CCardBody>
  </CCard>
</template>

<script setup>
import { CCard, CCardImage, CCardBody, CCardText } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CCard(style="width: 18rem")
    CCardImage(orientation="top" src="/assets/img/vue.jpg")
    CCardBody
      CCardText Some quick example text to build on the card title and make up the bulk of the card's content.
</template>

<script setup>
import { CCard, CCardImage, CCardBody, CCardText } from '@coreui/vue'
<\/script>`

const example5Code = `<template>
  <CCard style="width: 18rem">
    <CListGroup flush>
      <CListGroupItem>Cras justo odio</CListGroupItem>
      <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem>Vestibulum at eros</CListGroupItem>
    </CListGroup>
  </CCard>
</template>

<script setup>
import { CCard, CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example5PugCode = `<template lang="pug">
  CCard(style="width: 18rem")
    CListGroup(flush)
      CListGroupItem Cras justo odio
      CListGroupItem Dapibus ac facilisis in
      CListGroupItem Vestibulum at eros
</template>

<script setup>
import { CCard, CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example6Code = `<template>
  <CCard style="width: 18rem">
    <CCardHeader>Header</CCardHeader>
    <CListGroup flush>
      <CListGroupItem>Cras justo odio</CListGroupItem>
      <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem>Vestibulum at eros</CListGroupItem>
    </CListGroup>
  </CCard>
</template>

<script setup>
import { CCard, CCardHeader, CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example6PugCode = `<template lang="pug">
  CCard(style="width: 18rem")
    CCardHeader Header
    CListGroup(flush)
      CListGroupItem Cras justo odio
      CListGroupItem Dapibus ac facilisis in
      CListGroupItem Vestibulum at eros
</template>

<script setup>
import { CCard, CCardHeader, CListGroup, CListGroupItem } from '@coreui/vue'
<\/script>`

const example7Code = `<template>
  <CCard style="width: 18rem">
    <CListGroup flush>
      <CListGroupItem>Cras justo odio</CListGroupItem>
      <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem>Vestibulum at eros</CListGroupItem>
    </CListGroup>
    <CCardFooter>Footer</CCardFooter>
  </CCard>
</template>

<script setup>
import { CCard, CListGroup, CListGroupItem, CCardFooter } from '@coreui/vue'
<\/script>`

const example7PugCode = `<template lang="pug">
  CCard(style="width: 18rem")
    CListGroup(flush)
      CListGroupItem Cras justo odio
      CListGroupItem Dapibus ac facilisis in
      CListGroupItem Vestibulum at eros
    CCardFooter Footer
</template>

<script setup>
import { CCard, CListGroup, CListGroupItem, CCardFooter } from '@coreui/vue'
<\/script>`

const example8Code = `<template>
  <CCard style="width: 18rem">
    <CCardImage orientation="top" src="/assets/img/vue.jpg" />
    <CCardBody>
      <CCardTitle>Card title</CCardTitle>
      <CCardText
        >Some quick example text to build on the card title and make up the bulk of the card's
        content.</CCardText
      >
    </CCardBody>
    <CListGroup flush>
      <CListGroupItem>Cras justo odio</CListGroupItem>
      <CListGroupItem>Dapibus ac facilisis in</CListGroupItem>
      <CListGroupItem>Vestibulum at eros</CListGroupItem>
    </CListGroup>
    <CCardBody>
      <CCardLink href="#">Card link</CCardLink>
      <CCardLink href="#">Another link</CCardLink>
    </CCardBody>
  </CCard>
</template>

<script setup>
import {
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CListGroup,
  CListGroupItem,
  CCardLink,
} from '@coreui/vue'
<\/script>`

const example8PugCode = `<template lang="pug">
  CCard(style="width: 18rem")
    CCardImage(orientation="top" src="/assets/img/vue.jpg")
    CCardBody
      CCardTitle Card title
      CCardText Some quick example text to build on the card title and make up the bulk of the card's content.
    CListGroup(flush)
      CListGroupItem Cras justo odio
      CListGroupItem Dapibus ac facilisis in
      CListGroupItem Vestibulum at eros
    CCardBody
      CCardLink(href="#") Card link
      CCardLink(href="#") Another link
</template>

<script setup>
import {
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CListGroup,
  CListGroupItem,
  CCardLink,
} from '@coreui/vue'
<\/script>`

const example9Code = `<template>
  <CCard>
    <CCardHeader>Header</CCardHeader>
    <CCardBody>
      <CCardTitle>Special title treatment</CCardTitle>
      <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
      <CButton color="primary" href="#">Go somewhere</CButton>
    </CCardBody>
  </CCard>
</template>

<script setup>
import { CCard, CCardHeader, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example9PugCode = `<template lang="pug">
  CCard
    CCardHeader Header
    CCardBody
      CCardTitle Special title treatment
      CCardText With supporting text below as a natural lead-in to additional content.
      CButton(color="primary" href="#") Go somewhere
</template>

<script setup>
import { CCard, CCardHeader, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example10Code = `<template>
  <CCard>
    <CCardHeader as="h5">Header</CCardHeader>
    <CCardBody>
      <CCardTitle>Special title treatment</CCardTitle>
      <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
      <CButton color="primary" href="#">Go somewhere</CButton>
    </CCardBody>
  </CCard>
</template>

<script setup>
import { CCard, CCardHeader, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example10PugCode = `<template lang="pug">
  CCard
    CCardHeader(as="h5") Header
    CCardBody
      CCardTitle Special title treatment
      CCardText With supporting text below as a natural lead-in to additional content.
      CButton(color="primary" href="#") Go somewhere
</template>

<script setup>
import { CCard, CCardHeader, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example11Code = `<template>
  <CCard>
    <CCardHeader>Quote</CCardHeader>
    <CCardBody>
      <blockquote class="blockquote mb-0">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.</p>
        <footer class="blockquote-footer">
          Someone famous in <cite title="Source Title">Source Title</cite>
        </footer>
      </blockquote>
    </CCardBody>
  </CCard>
</template>

<script setup>
import { CCard, CCardHeader, CCardBody } from '@coreui/vue'
<\/script>`

const example11PugCode = `<template lang="pug">
  CCard
    CCardHeader Quote
    CCardBody
      blockquote.blockquote.mb-0
        p Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.
        footer.blockquote-footer
          | Someone famous in 
          cite(title="Source Title") Source Title
</template>

<script setup>
import { CCard, CCardHeader, CCardBody } from '@coreui/vue'
<\/script>`

const example12Code = `<template>
  <CCard class="text-center">
    <CCardHeader>Header</CCardHeader>
    <CCardBody>
      <CCardTitle>Special title treatment</CCardTitle>
      <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
      <CButton color="primary" href="#">Go somewhere</CButton>
    </CCardBody>
    <CCardFooter class="text-body-secondary">2 days ago</CCardFooter>
  </CCard>
</template>

<script setup>
import {
  CCard,
  CCardHeader,
  CCardBody,
  CCardTitle,
  CCardText,
  CButton,
  CCardFooter,
} from '@coreui/vue'
<\/script>`

const example12PugCode = `<template lang="pug">
  CCard.text-center
    CCardHeader Header
    CCardBody
      CCardTitle Special title treatment
      CCardText With supporting text below as a natural lead-in to additional content.
      CButton(color="primary" href="#") Go somewhere
    CCardFooter.text-body-secondary 2 days ago
</template>

<script setup>
import {
  CCard,
  CCardHeader,
  CCardBody,
  CCardTitle,
  CCardText,
  CButton,
  CCardFooter,
} from '@coreui/vue'
<\/script>`

const example13Code = `<template>
  <CRow>
    <CCol :sm="6">
      <CCard>
        <CCardBody>
          <CCardTitle>Special title treatment</CCardTitle>
          <CCardText
            >With supporting text below as a natural lead-in to additional content.</CCardText
          >
          <CButton color="primary" href="#">Go somewhere</CButton>
        </CCardBody>
      </CCard>
    </CCol>
    <CCol :sm="6">
      <CCard>
        <CCardBody>
          <CCardTitle>Special title treatment</CCardTitle>
          <CCardText
            >With supporting text below as a natural lead-in to additional content.</CCardText
          >
          <CButton color="primary" href="#">Go somewhere</CButton>
        </CCardBody>
      </CCard>
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CCol, CCard, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example13PugCode = `<template lang="pug">
  CRow
    CCol(:sm="6")
      CCard
        CCardBody
          CCardTitle Special title treatment
          CCardText With supporting text below as a natural lead-in to additional content.
          CButton(color="primary" href="#") Go somewhere
    CCol(:sm="6")
      CCard
        CCardBody
          CCardTitle Special title treatment
          CCardText With supporting text below as a natural lead-in to additional content.
          CButton(color="primary" href="#") Go somewhere
</template>

<script setup>
import { CRow, CCol, CCard, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example14Code = `<template>
  <CCard class="w-75">
    <CCardBody>
      <CCardTitle>Card title</CCardTitle>
      <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
      <CButton color="primary" href="#">Go somewhere</CButton>
    </CCardBody>
  </CCard>
  <CCard class="w-50">
    <CCardBody>
      <CCardTitle>Card title</CCardTitle>
      <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
      <CButton color="primary" href="#">Go somewhere</CButton>
    </CCardBody>
  </CCard>
</template>

<script setup>
import { CCard, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example14PugCode = `<template lang="pug">
  CCard.w-75
    CCardBody
      CCardTitle Card title
      CCardText With supporting text below as a natural lead-in to additional content.
      CButton(color="primary" href="#") Go somewhere
  CCard.w-50
    CCardBody
      CCardTitle Card title
      CCardText With supporting text below as a natural lead-in to additional content.
      CButton(color="primary" href="#") Go somewhere
</template>

<script setup>
import { CCard, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example15Code = `<template>
  <CCard style="width: 18rem">
    <CCardBody>
      <CCardTitle>Special title treatment</CCardTitle>
      <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
      <CButton color="primary" href="#">Go somewhere</CButton>
    </CCardBody>
  </CCard>
</template>

<script setup>
import { CCard, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example15PugCode = `<template lang="pug">
  CCard(style="width: 18rem")
    CCardBody
      CCardTitle Special title treatment
      CCardText With supporting text below as a natural lead-in to additional content.
      CButton(color="primary" href="#") Go somewhere
</template>

<script setup>
import { CCard, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example16Code = `<template>
  <CCard style="width: 18rem">
    <CCardBody>
      <CCardTitle>Special title treatment</CCardTitle>
      <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
      <CButton color="primary" href="#">Go somewhere</CButton>
    </CCardBody>
  </CCard>
  <CCard class="text-center" style="width: 18rem">
    <CCardBody>
      <CCardTitle>Special title treatment</CCardTitle>
      <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
      <CButton color="primary" href="#">Go somewhere</CButton>
    </CCardBody>
  </CCard>
  <CCard class="text-end" style="width: 18rem">
    <CCardBody>
      <CCardTitle>Special title treatment</CCardTitle>
      <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
      <CButton color="primary" href="#">Go somewhere</CButton>
    </CCardBody>
  </CCard>
</template>

<script setup>
import { CCard, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example16PugCode = `<template lang="pug">
  CCard(style="width: 18rem")
    CCardBody
      CCardTitle Special title treatment
      CCardText With supporting text below as a natural lead-in to additional content.
      CButton(color="primary" href="#") Go somewhere
  CCard.text-center(style="width: 18rem")
    CCardBody
      CCardTitle Special title treatment
      CCardText With supporting text below as a natural lead-in to additional content.
      CButton(color="primary" href="#") Go somewhere
  CCard.text-end(style="width: 18rem")
    CCardBody
      CCardTitle Special title treatment
      CCardText With supporting text below as a natural lead-in to additional content.
      CButton(color="primary" href="#") Go somewhere
</template>

<script setup>
import { CCard, CCardBody, CCardTitle, CCardText, CButton } from '@coreui/vue'
<\/script>`

const example17Code = `<template>
  <CCard class="text-center">
    <CCardHeader>
      <CNav variant="tabs" class="card-header-tabs">
        <CNavItem>
          <CNavLink href="#" active> Active </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink href="#"> Link </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink href="#" disabled> Disabled </CNavLink>
        </CNavItem>
      </CNav>
    </CCardHeader>
    <CCardBody>
      <CCardTitle>Special title treatment</CCardTitle>
      <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
      <CButton color="primary" href="#">Go somewhere</CButton>
    </CCardBody>
  </CCard>
</template>

<script setup>
import {
  CCard,
  CCardHeader,
  CNav,
  CNavItem,
  CNavLink,
  CCardBody,
  CCardTitle,
  CCardText,
  CButton,
} from '@coreui/vue'
<\/script>`

const example17PugCode = `<template lang="pug">
  CCard.text-center
    CCardHeader
      CNav.card-header-tabs(variant="tabs")
        CNavItem
          CNavLink(href="#" active) Active
        CNavItem
          CNavLink(href="#") Link
        CNavItem
          CNavLink(href="#" disabled) Disabled
    CCardBody
      CCardTitle Special title treatment
      CCardText With supporting text below as a natural lead-in to additional content.
      CButton(color="primary" href="#") Go somewhere
</template>

<script setup>
import {
  CCard,
  CCardHeader,
  CNav,
  CNavItem,
  CNavLink,
  CCardBody,
  CCardTitle,
  CCardText,
  CButton,
} from '@coreui/vue'
<\/script>`

const example18Code = `<template>
  <CCard class="text-center">
    <CCardHeader>
      <CNav variant="pills" class="card-header-pills">
        <CNavItem>
          <CNavLink href="#" active> Active </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink href="#"> Link </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink href="#" disabled> Disabled </CNavLink>
        </CNavItem>
      </CNav>
    </CCardHeader>
    <CCardBody>
      <CCardTitle>Special title treatment</CCardTitle>
      <CCardText>With supporting text below as a natural lead-in to additional content.</CCardText>
      <CButton color="primary" href="#">Go somewhere</CButton>
    </CCardBody>
  </CCard>
</template>

<script setup>
import {
  CCard,
  CCardHeader,
  CNav,
  CNavItem,
  CNavLink,
  CCardBody,
  CCardTitle,
  CCardText,
  CButton,
} from '@coreui/vue'
<\/script>`

const example18PugCode = `<template lang="pug">
  CCard.text-center
    CCardHeader
      CNav.card-header-pills(variant="pills")
        CNavItem
          CNavLink(href="#" active) Active
        CNavItem
          CNavLink(href="#") Link
        CNavItem
          CNavLink(href="#" disabled) Disabled
    CCardBody
      CCardTitle Special title treatment
      CCardText With supporting text below as a natural lead-in to additional content.
      CButton(color="primary" href="#") Go somewhere
</template>

<script setup>
import {
  CCard,
  CCardHeader,
  CNav,
  CNavItem,
  CNavLink,
  CCardBody,
  CCardTitle,
  CCardText,
  CButton,
} from '@coreui/vue'
<\/script>`

const example19Code = `<template>
  <CCard class="mb-3">
    <CCardImage orientation="top" src="/assets/img/vue.jpg" />
    <CCardBody>
      <CCardTitle>Card title</CCardTitle>
      <CCardText
        >This is a wider card with supporting text below as a natural lead-in to additional content.
        This content is a little bit longer.</CCardText
      >
      <CCardText><small class="text-body-secondary">Last updated 3 mins ago</small></CCardText>
    </CCardBody>
  </CCard>
  <CCard class="mb-3">
    <CCardBody>
      <CCardTitle>Card title</CCardTitle>
      <CCardText
        >This is a wider card with supporting text below as a natural lead-in to additional content.
        This content is a little bit longer.</CCardText
      >
      <CCardText><small class="text-body-secondary">Last updated 3 mins ago</small></CCardText>
    </CCardBody>
    <CCardImage orientation="bottom" src="/assets/img/vue.jpg" />
  </CCard>
</template>

<script setup>
import { CCard, CCardImage, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example19PugCode = `<template lang="pug">
  CCard.mb-3
    CCardImage(orientation="top" src="/assets/img/vue.jpg")
    CCardBody
      CCardTitle Card title
      CCardText
        | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
      CCardText
        small.text-body-secondary Last updated 3 mins ago
  CCard.mb-3
    CCardBody
      CCardTitle Card title
      CCardText
        | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
      CCardText
        small.text-body-secondary Last updated 3 mins ago
    CCardImage(orientation="bottom" src="/assets/img/vue.jpg")
</template>

<script setup>
import { CCard, CCardImage, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example20Code = `<template>
  <CCard class="mb-3 bg-dark text-white">
    <CCardImage src="/assets/img/vue.jpg" />
    <CCardImageOverlay>
      <CCardTitle>Card title</CCardTitle>
      <CCardText
        >This is a wider card with supporting text below as a natural lead-in to additional content.
        This content is a little bit longer.</CCardText
      >
      <CCardText>Last updated 3 mins ago</CCardText>
    </CCardImageOverlay>
  </CCard>
</template>

<script setup>
import { CCard, CCardImage, CCardImageOverlay, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example20PugCode = `<template lang="pug">
  CCard.mb-3.bg-dark.text-white
    CCardImage(src="/assets/img/vue.jpg")
    CCardImageOverlay
      CCardTitle Card title
      CCardText
        | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
      CCardText Last updated 3 mins ago
</template>

<script setup>
import { CCard, CCardImage, CCardImageOverlay, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example21Code = `<template>
  <CCard class="mb-3" style="max-width: 540px">
    <CRow class="g-0">
      <CCol :md="4">
        <CImage class="rounded-start" fluid src="/assets/img/vue.jpg" />
      </CCol>
      <CCol :md="8">
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
          <CCardText><small class="text-body-secondary">Last updated 3 mins ago</small></CCardText>
        </CCardBody>
      </CCol>
    </CRow>
  </CCard>
</template>

<script setup>
import { CCard, CRow, CCol, CImage, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example21PugCode = `<template lang="pug">
  CCard.mb-3(style="max-width: 540px")
    CRow.g-0
      CCol(:md="4")
        CImage.rounded-start(fluid src="/assets/img/vue.jpg")
      CCol(:md="8")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
          CCardText
            small.text-body-secondary Last updated 3 mins ago
</template>

<script setup>
import { CCard, CRow, CCol, CImage, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example22Code = `<template>
  <template
    v-for="item in [
      { color: 'primary', textColor: 'white' },
      { color: 'secondary', textColor: 'white' },
      { color: 'success', textColor: 'white' },
      { color: 'danger', textColor: 'white' },
      { color: 'warning' },
      { color: 'info', textColor: 'white' },
      { color: 'light' },
      { color: 'dark', textColor: 'white' },
    ]"
    :key="item.color"
  >
    <CCard :color="item.color" :text-color="item.textColor" class="mb-3" style="max-width: 18rem">
      <CCardHeader>Header</CCardHeader>
      <CCardBody>
        <CCardTitle>{{ item.color }} card title</CCardTitle>
        <CCardText
          >Some quick example text to build on the card title and make up the bulk of the card's
          content.</CCardText
        >
      </CCardBody>
    </CCard>
  </template>
</template>

<script setup>
import { CCard, CCardHeader, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example22PugCode = `<template lang="pug">
  template(
    v-for=\`item in [
          { color: 'primary', textColor: 'white' },
          { color: 'secondary', textColor: 'white' },
          { color: 'success', textColor: 'white' },
          { color: 'danger', textColor: 'white' },
          { color: 'warning' },
          { color: 'info', textColor: 'white' },
          { color: 'light' },
          { color: 'dark', textColor: 'white' },
        ]\`
    :key="item.color"
  )
    CCard.mb-3(:color="item.color" :text-color="item.textColor" style="max-width: 18rem")
      CCardHeader Header
      CCardBody
        CCardTitle {{ item.color }} card title
        CCardText Some quick example text to build on the card title and make up the bulk of the card's content.
</template>

<script setup>
import { CCard, CCardHeader, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example23Code = `<template>
  <template
    v-for="item in [
      { color: 'primary' },
      { color: 'secondary' },
      { color: 'success' },
      { color: 'danger' },
      { color: 'warning' },
      { color: 'info' },
      { color: 'light' },
      { color: 'dark' },
    ]"
    :key="item.color"
  >
    <CCard :text-bg-color="item.color" class="mb-3" style="max-width: 18rem">
      <CCardHeader>Header</CCardHeader>
      <CCardBody>
        <CCardTitle>{{ item.color }} card title</CCardTitle>
        <CCardText
          >Some quick example text to build on the card title and make up the bulk of the card's
          content.</CCardText
        >
      </CCardBody>
    </CCard>
  </template>
</template>

<script setup>
import { CCard, CCardHeader, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example23PugCode = `<template lang="pug">
  template(
    v-for=\`item in [
          { color: 'primary' },
          { color: 'secondary' },
          { color: 'success' },
          { color: 'danger' },
          { color: 'warning' },
          { color: 'info' },
          { color: 'light' },
          { color: 'dark' },
        ]\`
    :key="item.color"
  )
    CCard.mb-3(:text-bg-color="item.color" style="max-width: 18rem")
      CCardHeader Header
      CCardBody
        CCardTitle {{ item.color }} card title
        CCardText Some quick example text to build on the card title and make up the bulk of the card's content.
</template>

<script setup>
import { CCard, CCardHeader, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example24Code = `<template>
  <template
    v-for="item in [
      { color: 'primary', textColor: 'primary' },
      { color: 'secondary', textColor: 'secondary' },
      { color: 'success', textColor: 'success' },
      { color: 'danger', textColor: 'danger' },
      { color: 'warning', textColor: 'warning' },
      { color: 'info', textColor: 'info' },
      { color: 'light' },
      { color: 'dark' },
    ]"
    :key="item.color"
  >
    <CCard
      :text-color="item.textColor"
      class="mb-3"
      :class="'border-' + item.color"
      style="max-width: 18rem"
    >
      <CCardHeader>Header</CCardHeader>
      <CCardBody>
        <CCardTitle>{{ item.color }} card title</CCardTitle>
        <CCardText
          >Some quick example text to build on the card title and make up the bulk of the card's
          content.</CCardText
        >
      </CCardBody>
    </CCard>
  </template>
</template>

<script setup>
import { CCard, CCardHeader, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example24PugCode = `<template lang="pug">
  template(
    v-for=\`item in [
          { color: 'primary', textColor: 'primary' },
          { color: 'secondary', textColor: 'secondary' },
          { color: 'success', textColor: 'success' },
          { color: 'danger', textColor: 'danger' },
          { color: 'warning', textColor: 'warning' },
          { color: 'info', textColor: 'info' },
          { color: 'light' },
          { color: 'dark' },
        ]\`
    :key="item.color"
  )
    CCard.mb-3(
      :text-color="item.textColor"
      :class="'border-' + item.color"
      style="max-width: 18rem"
    )
      CCardHeader Header
      CCardBody
        CCardTitle {{ item.color }} card title
        CCardText Some quick example text to build on the card title and make up the bulk of the card's content.
</template>

<script setup>
import { CCard, CCardHeader, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example25Code = `<template>
  <template
    v-for="item in [
      { color: 'primary', textColor: 'primary' },
      { color: 'secondary', textColor: 'secondary' },
      { color: 'success', textColor: 'success' },
      { color: 'danger', textColor: 'danger' },
      { color: 'warning', textColor: 'warning' },
      { color: 'info', textColor: 'info' },
      { color: 'light' },
      { color: 'dark' },
    ]"
    :key="item.color"
  >
    <CCard
      :text-color="item.textColor"
      class="mb-3 border-top-3"
      :class="'border-top-' + item.color"
      style="max-width: 18rem"
    >
      <CCardHeader>Header</CCardHeader>
      <CCardBody>
        <CCardTitle>{{ item.color }} card title</CCardTitle>
        <CCardText
          >Some quick example text to build on the card title and make up the bulk of the card's
          content.</CCardText
        >
      </CCardBody>
    </CCard>
  </template>
</template>

<script setup>
import { CCard, CCardHeader, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example25PugCode = `<template lang="pug">
  template(
    v-for=\`item in [
          { color: 'primary', textColor: 'primary' },
          { color: 'secondary', textColor: 'secondary' },
          { color: 'success', textColor: 'success' },
          { color: 'danger', textColor: 'danger' },
          { color: 'warning', textColor: 'warning' },
          { color: 'info', textColor: 'info' },
          { color: 'light' },
          { color: 'dark' },
        ]\`
    :key="item.color"
  )
    CCard.mb-3.border-top-3(
      :text-color="item.textColor"
      :class="'border-top-' + item.color"
      style="max-width: 18rem"
    )
      CCardHeader Header
      CCardBody
        CCardTitle {{ item.color }} card title
        CCardText Some quick example text to build on the card title and make up the bulk of the card's content.
</template>

<script setup>
import { CCard, CCardHeader, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example26Code = `<template>
  <CCardGroup>
    <CCard>
      <CCardImage orientation="top" src="/assets/img/vue.jpg" />
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText
          >This is a wider card with supporting text below as a natural lead-in to additional
          content. This content is a little bit longer.</CCardText
        >
        <CCardText><small class="text-body-secondary">Last updated 3 mins ago</small></CCardText>
      </CCardBody>
    </CCard>
    <CCard>
      <CCardImage orientation="top" src="/assets/img/vue.jpg" />
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText
          >This card has supporting text below as a natural lead-in to additional
          content.</CCardText
        >
        <CCardText><small class="text-body-secondary">Last updated 3 mins ago</small></CCardText>
      </CCardBody>
    </CCard>
    <CCard>
      <CCardImage orientation="top" src="/assets/img/vue.jpg" />
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText
          >This is a wider card with supporting text below as a natural lead-in to additional
          content. This card has even longer content than the first to show that equal height
          action.</CCardText
        >
        <CCardText><small class="text-body-secondary">Last updated 3 mins ago</small></CCardText>
      </CCardBody>
    </CCard>
  </CCardGroup>
</template>

<script setup>
import { CCardGroup, CCard, CCardImage, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example26PugCode = `<template lang="pug">
  CCardGroup
    CCard
      CCardImage(orientation="top" src="/assets/img/vue.jpg")
      CCardBody
        CCardTitle Card title
        CCardText
          | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        CCardText
          small.text-body-secondary Last updated 3 mins ago
    CCard
      CCardImage(orientation="top" src="/assets/img/vue.jpg")
      CCardBody
        CCardTitle Card title
        CCardText This card has supporting text below as a natural lead-in to additional content.
        CCardText
          small.text-body-secondary Last updated 3 mins ago
    CCard
      CCardImage(orientation="top" src="/assets/img/vue.jpg")
      CCardBody
        CCardTitle Card title
        CCardText
          | This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.
        CCardText
          small.text-body-secondary Last updated 3 mins ago
</template>

<script setup>
import { CCardGroup, CCard, CCardImage, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example27Code = `<template>
  <CCardGroup>
    <CCard>
      <CCardImage orientation="top" src="/assets/img/vue.jpg" />
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText
          >This is a wider card with supporting text below as a natural lead-in to additional
          content. This content is a little bit longer.</CCardText
        >
      </CCardBody>
      <CCardFooter><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter>
    </CCard>
    <CCard>
      <CCardImage orientation="top" src="/assets/img/vue.jpg" />
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText
          >This card has supporting text below as a natural lead-in to additional
          content.</CCardText
        >
      </CCardBody>
      <CCardFooter><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter>
    </CCard>
    <CCard>
      <CCardImage orientation="top" src="/assets/img/vue.jpg" />
      <CCardBody>
        <CCardTitle>Card title</CCardTitle>
        <CCardText
          >This is a wider card with supporting text below as a natural lead-in to additional
          content. This card has even longer content than the first to show that equal height
          action.</CCardText
        >
      </CCardBody>
      <CCardFooter><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter>
    </CCard>
  </CCardGroup>
</template>

<script setup>
import {
  CCardGroup,
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CCardFooter,
} from '@coreui/vue'
<\/script>`

const example27PugCode = `<template lang="pug">
  CCardGroup
    CCard
      CCardImage(orientation="top" src="/assets/img/vue.jpg")
      CCardBody
        CCardTitle Card title
        CCardText
          | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
      CCardFooter
        small.text-body-secondary Last updated 3 mins ago
    CCard
      CCardImage(orientation="top" src="/assets/img/vue.jpg")
      CCardBody
        CCardTitle Card title
        CCardText This card has supporting text below as a natural lead-in to additional content.
      CCardFooter
        small.text-body-secondary Last updated 3 mins ago
    CCard
      CCardImage(orientation="top" src="/assets/img/vue.jpg")
      CCardBody
        CCardTitle Card title
        CCardText
          | This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.
      CCardFooter
        small.text-body-secondary Last updated 3 mins ago
</template>

<script setup>
import {
  CCardGroup,
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CCardFooter,
} from '@coreui/vue'
<\/script>`

const example28Code = `<template>
  <CRow :xs="{ cols: 1, gutter: 4 }" :md="{ cols: 2 }">
    <CCol xs>
      <CCard>
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
        </CCardBody>
        <CCardFooter
          ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
        >
      </CCard>
    </CCol>
    <CCol xs>
      <CCard>
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
        </CCardBody>
        <CCardFooter
          ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
        >
      </CCard>
    </CCol>
    <CCol xs>
      <CCard>
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
        </CCardBody>
        <CCardFooter
          ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
        >
      </CCard>
    </CCol>
    <CCol xs>
      <CCard>
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
        </CCardBody>
        <CCardFooter
          ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
        >
      </CCard>
    </CCol>
  </CRow>
</template>

<script setup>
import {
  CRow,
  CCol,
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CCardFooter,
} from '@coreui/vue'
<\/script>`

const example28PugCode = `<template lang="pug">
  CRow(:xs="{ cols: 1, gutter: 4 }" :md="{ cols: 2 }")
    CCol(xs)
      CCard
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        CCardFooter
          small.text-body-secondary Last updated 3 mins ago
    CCol(xs)
      CCard
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        CCardFooter
          small.text-body-secondary Last updated 3 mins ago
    CCol(xs)
      CCard
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        CCardFooter
          small.text-body-secondary Last updated 3 mins ago
    CCol(xs)
      CCard
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        CCardFooter
          small.text-body-secondary Last updated 3 mins ago
</template>

<script setup>
import {
  CRow,
  CCol,
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CCardFooter,
} from '@coreui/vue'
<\/script>`

const example29Code = `<template>
  <CRow :xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }">
    <CCol xs>
      <CCard>
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
        </CCardBody>
        <CCardFooter
          ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
        >
      </CCard>
    </CCol>
    <CCol xs>
      <CCard>
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
        </CCardBody>
        <CCardFooter
          ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
        >
      </CCard>
    </CCol>
    <CCol xs>
      <CCard>
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
        </CCardBody>
        <CCardFooter
          ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
        >
      </CCard>
    </CCol>
    <CCol xs>
      <CCard>
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
        </CCardBody>
        <CCardFooter
          ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
        >
      </CCard>
    </CCol>
  </CRow>
</template>

<script setup>
import {
  CRow,
  CCol,
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CCardFooter,
} from '@coreui/vue'
<\/script>`

const example29PugCode = `<template lang="pug">
  CRow(:xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }")
    CCol(xs)
      CCard
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        CCardFooter
          small.text-body-secondary Last updated 3 mins ago
    CCol(xs)
      CCard
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        CCardFooter
          small.text-body-secondary Last updated 3 mins ago
    CCol(xs)
      CCard
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        CCardFooter
          small.text-body-secondary Last updated 3 mins ago
    CCol(xs)
      CCard
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        CCardFooter
          small.text-body-secondary Last updated 3 mins ago
</template>

<script setup>
import {
  CRow,
  CCol,
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CCardFooter,
} from '@coreui/vue'
<\/script>`

const example30Code = `<template>
  <CRow :xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }">
    <CCol xs>
      <CCard class="h-100">
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
        </CCardBody>
      </CCard>
    </CCol>
    <CCol xs>
      <CCard class="h-100">
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This card has supporting text below as a natural lead-in to additional
            content.</CCardText
          >
        </CCardBody>
      </CCard>
    </CCol>
    <CCol xs>
      <CCard class="h-100">
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This card has even longer content than the first to show that equal height
            action.</CCardText
          >
        </CCardBody>
      </CCard>
    </CCol>
    <CCol xs>
      <CCard class="h-100">
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
        </CCardBody>
      </CCard>
    </CCol>
  </CRow>
</template>

<script setup>
import { CRow, CCol, CCard, CCardImage, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example30PugCode = `<template lang="pug">
  CRow(:xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }")
    CCol(xs)
      CCard.h-100
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
    CCol(xs)
      CCard.h-100
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText This card has supporting text below as a natural lead-in to additional content.
    CCol(xs)
      CCard.h-100
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.
    CCol(xs)
      CCard.h-100
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
</template>

<script setup>
import { CRow, CCol, CCard, CCardImage, CCardBody, CCardTitle, CCardText } from '@coreui/vue'
<\/script>`

const example31Code = `<template>
  <CRow :xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }">
    <CCol xs>
      <CCard class="h-100">
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This content is a little bit longer.</CCardText
          >
        </CCardBody>
        <CCardFooter
          ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
        >
      </CCard>
    </CCol>
    <CCol xs>
      <CCard class="h-100">
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This card has supporting text below as a natural lead-in to additional
            content.</CCardText
          >
        </CCardBody>
        <CCardFooter
          ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
        >
      </CCard>
    </CCol>
    <CCol xs>
      <CCard class="h-100">
        <CCardImage orientation="top" src="/assets/img/vue.jpg" />
        <CCardBody>
          <CCardTitle>Card title</CCardTitle>
          <CCardText
            >This is a wider card with supporting text below as a natural lead-in to additional
            content. This card has even longer content than the first to show that equal height
            action.</CCardText
          >
        </CCardBody>
        <CCardFooter
          ><small class="text-body-secondary">Last updated 3 mins ago</small></CCardFooter
        >
      </CCard>
    </CCol>
  </CRow>
</template>

<script setup>
import {
  CRow,
  CCol,
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CCardFooter,
} from '@coreui/vue'
<\/script>`

const example31PugCode = `<template lang="pug">
  CRow(:xs="{ cols: 1, gutter: 4 }" :md="{ cols: 3 }")
    CCol(xs)
      CCard.h-100
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        CCardFooter
          small.text-body-secondary Last updated 3 mins ago
    CCol(xs)
      CCard.h-100
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText This card has supporting text below as a natural lead-in to additional content.
        CCardFooter
          small.text-body-secondary Last updated 3 mins ago
    CCol(xs)
      CCard.h-100
        CCardImage(orientation="top" src="/assets/img/vue.jpg")
        CCardBody
          CCardTitle Card title
          CCardText
            | This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.
        CCardFooter
          small.text-body-secondary Last updated 3 mins ago
</template>

<script setup>
import {
  CRow,
  CCol,
  CCard,
  CCardImage,
  CCardBody,
  CCardTitle,
  CCardText,
  CCardFooter,
} from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CCard',
    props: [
      {
        name: 'color',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '卡片背景色，套用 bg-{color} class；不會自動調整文字顏色。'
      },
      {
        name: 'textBgColor',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'",
        desc: '卡片背景色，套用 text-bg-{color} class，文字顏色會自動搭配背景對比。'
      },
      {
        name: 'textColor',
        type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'primary-emphasis' | 'secondary-emphasis' | 'success-emphasis' | 'danger-emphasis' | 'warning-emphasis' | 'info-emphasis' | 'light-emphasis' | 'body' | 'body-emphasis' | 'body-secondary' | 'body-tertiary' | 'black' | 'black-50' | 'white' | 'white-50'",
        desc: '卡片文字顏色，套用 text-{color} class。'
      }
    ]
  },
  {
    name: 'CCardHeader',
    props: [{ name: 'as', type: 'string', default: "'div'", desc: '要渲染的 HTML 標籤。' }]
  },
  {
    name: 'CCardImage',
    props: [
      { name: 'as', type: 'string', default: "'img'", desc: '要渲染的 HTML 標籤。' },
      {
        name: 'orientation',
        type: "'top' | 'bottom'",
        desc: '圖片位置：top 套用 card-img-top、bottom 套用 card-img-bottom；未設定時套用 card-img。'
      }
    ]
  },
  {
    name: 'CCardLink',
    props: [{ name: 'href', type: 'string', default: "'#'", desc: '連結網址；值為 # 時點擊會阻止預設跳轉。' }]
  },
  {
    name: 'CCardSubtitle',
    props: [{ name: 'as', type: 'string', default: "'h6'", desc: '要渲染的 HTML 標籤。' }]
  },
  {
    name: 'CCardText',
    props: [{ name: 'as', type: 'string', default: "'p'", desc: '要渲染的 HTML 標籤。' }]
  },
  {
    name: 'CCardTitle',
    props: [{ name: 'as', type: 'string', default: "'h5'", desc: '要渲染的 HTML 標籤。' }]
  }
]

</script>
