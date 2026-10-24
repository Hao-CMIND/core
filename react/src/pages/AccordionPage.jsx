/**
 * Accordion 組件文檔與實體驗證頁面 (AccordionPage)
 * 遵循 doc-page-rules：扁平標題錨點、TestDocCard 範例展示、CoreUI React 元件互動與 ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CAccordion } from '@/coreui/components/CAccordion.jsx'
import { CAccordionItem } from '@/coreui/components/CAccordionItem.jsx'
import { CAccordionHeader } from '@/coreui/components/CAccordionHeader.jsx'
import { CAccordionBody } from '@/coreui/components/CAccordionBody.jsx'

const example1Code = `<CAccordion activeItemKey={2}>
  <CAccordionItem itemKey={1}>
    <CAccordionHeader>Accordion Item #1</CAccordionHeader>
    <CAccordionBody>
      <strong>This is the first item's accordion body.</strong> It is hidden by default,
      until the collapse plugin adds the appropriate classes that we use to style each element.
      These classes control the overall appearance, as well as the showing and hiding via CSS
      transitions. You can modify any of this with custom CSS or overriding our default
      variables. It's also worth noting that just about any HTML can go within the <code>.accordion-body</code>,
      though the transition does limit overflow.
    </CAccordionBody>
  </CAccordionItem>
  <CAccordionItem itemKey={2}>
    <CAccordionHeader>Accordion Item #2</CAccordionHeader>
    <CAccordionBody>
      <strong>This is the second item's accordion body.</strong> It is hidden by default,
      until the collapse plugin adds the appropriate classes that we use to style each element.
      These classes control the overall appearance, as well as the showing and hiding via CSS
      transitions. You can modify any of this with custom CSS or overriding our default
      variables. It's also worth noting that just about any HTML can go within the <code>.accordion-body</code>,
      though the transition does limit overflow.
    </CAccordionBody>
  </CAccordionItem>
  <CAccordionItem itemKey={3}>
    <CAccordionHeader>Accordion Item #3</CAccordionHeader>
    <CAccordionBody>
      <strong>This is the third item's accordion body.</strong> It is hidden by default,
      until the collapse plugin adds the appropriate classes that we use to style each element.
      These classes control the overall appearance, as well as the showing and hiding via CSS
      transitions. You can modify any of this with custom CSS or overriding our default
      variables. It's also worth noting that just about any HTML can go within the <code>.accordion-body</code>,
      though the transition does limit overflow.
    </CAccordionBody>
  </CAccordionItem>
</CAccordion>`

const example2Code = `<CAccordion flush>
  <CAccordionItem itemKey={1}>
    <CAccordionHeader>Accordion Item #1</CAccordionHeader>
    <CAccordionBody>
      <strong>This is the first item's accordion body.</strong> It is hidden by default,
      until the collapse plugin adds the appropriate classes that we use to style each element.
      These classes control the overall appearance, as well as the showing and hiding via CSS
      transitions. You can modify any of this with custom CSS or overriding our default
      variables. It's also worth noting that just about any HTML can go within the <code>.accordion-body</code>,
      though the transition does limit overflow.
    </CAccordionBody>
  </CAccordionItem>
  <CAccordionItem itemKey={2}>
    <CAccordionHeader>Accordion Item #2</CAccordionHeader>
    <CAccordionBody>
      <strong>This is the second item's accordion body.</strong> It is hidden by default,
      until the collapse plugin adds the appropriate classes that we use to style each element.
      These classes control the overall appearance, as well as the showing and hiding via CSS
      transitions. You can modify any of this with custom CSS or overriding our default
      variables. It's also worth noting that just about any HTML can go within the <code>.accordion-body</code>,
      though the transition does limit overflow.
    </CAccordionBody>
  </CAccordionItem>
  <CAccordionItem itemKey={3}>
    <CAccordionHeader>Accordion Item #3</CAccordionHeader>
    <CAccordionBody>
      <strong>This is the third item's accordion body.</strong> It is hidden by default,
      until the collapse plugin adds the appropriate classes that we use to style each element.
      These classes control the overall appearance, as well as the showing and hiding via CSS
      transitions. You can modify any of this with custom CSS or overriding our default
      variables. It's also worth noting that just about any HTML can go within the <code>.accordion-body</code>,
      though the transition does limit overflow.
    </CAccordionBody>
  </CAccordionItem>
</CAccordion>`

const example3Code = `<CAccordion alwaysOpen activeItemKey={2}>
  <CAccordionItem itemKey={1}>
    <CAccordionHeader>Accordion Item #1</CAccordionHeader>
    <CAccordionBody>
      <strong>This is the first item's accordion body.</strong> It is hidden by default,
      until the collapse plugin adds the appropriate classes that we use to style each element.
      These classes control the overall appearance, as well as the showing and hiding via CSS
      transitions. You can modify any of this with custom CSS or overriding our default
      variables. It's also worth noting that just about any HTML can go within the <code>.accordion-body</code>,
      though the transition does limit overflow.
    </CAccordionBody>
  </CAccordionItem>
  <CAccordionItem itemKey={2}>
    <CAccordionHeader>Accordion Item #2</CAccordionHeader>
    <CAccordionBody>
      <strong>This is the second item's accordion body.</strong> It is hidden by default,
      until the collapse plugin adds the appropriate classes that we use to style each element.
      These classes control the overall appearance, as well as the showing and hiding via CSS
      transitions. You can modify any of this with custom CSS or overriding our default
      variables. It's also worth noting that just about any HTML can go within the <code>.accordion-body</code>,
      though the transition does limit overflow.
    </CAccordionBody>
  </CAccordionItem>
  <CAccordionItem itemKey={3}>
    <CAccordionHeader>Accordion Item #3</CAccordionHeader>
    <CAccordionBody>
      <strong>This is the third item's accordion body.</strong> It is hidden by default,
      until the collapse plugin adds the appropriate classes that we use to style each element.
      These classes control the overall appearance, as well as the showing and hiding via CSS
      transitions. You can modify any of this with custom CSS or overriding our default
      variables. It's also worth noting that just about any HTML can go within the <code>.accordion-body</code>,
      though the transition does limit overflow.
    </CAccordionBody>
  </CAccordionItem>
</CAccordion>`

// 組件 API 屬性定義清單
const apiItems = [
  {
    name: 'CAccordion',
    props: [
      {
        name: 'activeItemKey',
        type: 'number | string',
        desc: '目前展開的項目 key，對應 CAccordionItem 的 itemKey；變更時會同步展開對應項目。'
      },
      {
        name: 'alwaysOpen',
        type: 'boolean',
        default: 'false',
        desc: '是否允許同時展開多個項目；為 false 時展開一項會收合其他項目。'
      },
      {
        name: 'className',
        type: 'string',
        desc: '自訂根容器 CSS 類別名稱。'
      },
      {
        name: 'flush',
        type: 'boolean',
        default: 'false',
        desc: '移除外框與圓角，讓 accordion 填滿父容器（accordion-flush）。'
      }
    ]
  },
  {
    name: 'CAccordionItem',
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂項目容器 CSS 類別名稱。'
      },
      {
        name: 'id',
        type: 'string',
        desc: '項目 id，同時作為內容區 collapse 的 id；未指定時自動產生。'
      },
      {
        name: 'itemKey',
        type: 'number | string',
        desc: '項目識別 key，用來與 CAccordion 的 activeItemKey 比對是否展開；未指定時使用 id。'
      }
    ]
  },
  {
    name: 'CAccordionHeader',
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂標題容器 CSS 類別名稱。'
      }
    ]
  },
  {
    name: 'CAccordionBody',
    props: [
      {
        name: 'className',
        type: 'string',
        desc: '自訂內容主體容器 CSS 類別名稱。'
      }
    ]
  }
]

export function AccordionPage() {
  return (
    <>
      <h2 id="examples">Examples</h2>
      <TestDocCard code={example1Code} jsxCode={example1Code}>
        <CAccordion activeItemKey={2}>
          <CAccordionItem itemKey={1}>
            <CAccordionHeader>Accordion Item #1</CAccordionHeader>
            <CAccordionBody>
              <strong>This is the first item&#39;s accordion body.</strong> It is
              hidden by default, until the collapse plugin adds the appropriate
              classes that we use to style each element. These classes control
              the overall appearance, as well as the showing and hiding via CSS
              transitions. You can modify any of this with custom CSS or overriding
              our default variables. It&#39;s also worth noting that just about
              any HTML can go within the <code>.accordion-body</code>, though the
              transition does limit overflow.
            </CAccordionBody>
          </CAccordionItem>
          <CAccordionItem itemKey={2}>
            <CAccordionHeader>Accordion Item #2</CAccordionHeader>
            <CAccordionBody>
              <strong>This is the second item&#39;s accordion body.</strong> It is
              hidden by default, until the collapse plugin adds the appropriate
              classes that we use to style each element. These classes control
              the overall appearance, as well as the showing and hiding via CSS
              transitions. You can modify any of this with custom CSS or overriding
              our default variables. It&#39;s also worth noting that just about
              any HTML can go within the <code>.accordion-body</code>, though the
              transition does limit overflow.
            </CAccordionBody>
          </CAccordionItem>
          <CAccordionItem itemKey={3}>
            <CAccordionHeader>Accordion Item #3</CAccordionHeader>
            <CAccordionBody>
              <strong>This is the third item&#39;s accordion body.</strong> It is
              hidden by default, until the collapse plugin adds the appropriate
              classes that we use to style each element. These classes control
              the overall appearance, as well as the showing and hiding via CSS
              transitions. You can modify any of this with custom CSS or overriding
              our default variables. It&#39;s also worth noting that just about
              any HTML can go within the <code>.accordion-body</code>, though the
              transition does limit overflow.
            </CAccordionBody>
          </CAccordionItem>
        </CAccordion>
      </TestDocCard>

      <h3 id="flush">Flush</h3>
      <TestDocCard code={example2Code} jsxCode={example2Code}>
        <CAccordion flush>
          <CAccordionItem itemKey={1}>
            <CAccordionHeader>Accordion Item #1</CAccordionHeader>
            <CAccordionBody>
              <strong>This is the first item&#39;s accordion body.</strong> It is
              hidden by default, until the collapse plugin adds the appropriate
              classes that we use to style each element. These classes control
              the overall appearance, as well as the showing and hiding via CSS
              transitions. You can modify any of this with custom CSS or overriding
              our default variables. It&#39;s also worth noting that just about
              any HTML can go within the <code>.accordion-body</code>, though the
              transition does limit overflow.
            </CAccordionBody>
          </CAccordionItem>
          <CAccordionItem itemKey={2}>
            <CAccordionHeader>Accordion Item #2</CAccordionHeader>
            <CAccordionBody>
              <strong>This is the second item&#39;s accordion body.</strong> It is
              hidden by default, until the collapse plugin adds the appropriate
              classes that we use to style each element. These classes control
              the overall appearance, as well as the showing and hiding via CSS
              transitions. You can modify any of this with custom CSS or overriding
              our default variables. It&#39;s also worth noting that just about
              any HTML can go within the <code>.accordion-body</code>, though the
              transition does limit overflow.
            </CAccordionBody>
          </CAccordionItem>
          <CAccordionItem itemKey={3}>
            <CAccordionHeader>Accordion Item #3</CAccordionHeader>
            <CAccordionBody>
              <strong>This is the third item&#39;s accordion body.</strong> It is
              hidden by default, until the collapse plugin adds the appropriate
              classes that we use to style each element. These classes control
              the overall appearance, as well as the showing and hiding via CSS
              transitions. You can modify any of this with custom CSS or overriding
              our default variables. It&#39;s also worth noting that just about
              any HTML can go within the <code>.accordion-body</code>, though the
              transition does limit overflow.
            </CAccordionBody>
          </CAccordionItem>
        </CAccordion>
      </TestDocCard>

      <h3 id="always-open">Always open</h3>
      <TestDocCard code={example3Code} jsxCode={example3Code}>
        <CAccordion alwaysOpen activeItemKey={2}>
          <CAccordionItem itemKey={1}>
            <CAccordionHeader>Accordion Item #1</CAccordionHeader>
            <CAccordionBody>
              <strong>This is the first item&#39;s accordion body.</strong> It is
              hidden by default, until the collapse plugin adds the appropriate
              classes that we use to style each element. These classes control
              the overall appearance, as well as the showing and hiding via CSS
              transitions. You can modify any of this with custom CSS or overriding
              our default variables. It&#39;s also worth noting that just about
              any HTML can go within the <code>.accordion-body</code>, though the
              transition does limit overflow.
            </CAccordionBody>
          </CAccordionItem>
          <CAccordionItem itemKey={2}>
            <CAccordionHeader>Accordion Item #2</CAccordionHeader>
            <CAccordionBody>
              <strong>This is the second item&#39;s accordion body.</strong> It is
              hidden by default, until the collapse plugin adds the appropriate
              classes that we use to style each element. These classes control
              the overall appearance, as well as the showing and hiding via CSS
              transitions. You can modify any of this with custom CSS or overriding
              our default variables. It&#39;s also worth noting that just about
              any HTML can go within the <code>.accordion-body</code>, though the
              transition does limit overflow.
            </CAccordionBody>
          </CAccordionItem>
          <CAccordionItem itemKey={3}>
            <CAccordionHeader>Accordion Item #3</CAccordionHeader>
            <CAccordionBody>
              <strong>This is the third item&#39;s accordion body.</strong> It is
              hidden by default, until the collapse plugin adds the appropriate
              classes that we use to style each element. These classes control
              the overall appearance, as well as the showing and hiding via CSS
              transitions. You can modify any of this with custom CSS or overriding
              our default variables. It&#39;s also worth noting that just about
              any HTML can go within the <code>.accordion-body</code>, though the
              transition does limit overflow.
            </CAccordionBody>
          </CAccordionItem>
        </CAccordion>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default AccordionPage
