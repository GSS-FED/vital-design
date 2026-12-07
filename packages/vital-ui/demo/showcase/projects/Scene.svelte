<script lang="ts">
  import { Avatar, AvatarFallback } from '@ui-sdk/svelte/avatar';
  import {
    Autocomplete,
    AutocompleteContent,
    AutocompleteInput,
    AutocompleteItem,
    AutocompleteItemText,
    AutocompleteList,
    AutocompleteTrigger,
  } from '@ui-sdk/svelte/autocomplete';
  import { Button } from '@ui-sdk/svelte/button';
  import { Checkbox, CheckboxIndicator } from '@ui-sdk/svelte/checkbox';
  import {
    Combobox,
    ComboboxContent,
    ComboboxInput,
    ComboboxItem,
    ComboboxItemIndicator,
    ComboboxItemText,
    ComboboxList,
    ComboboxTrigger,
  } from '@ui-sdk/svelte/combobox';
  import { Input, InputClear, InputGroup } from '@ui-sdk/svelte/input';
  import {
    Menu,
    MenuContent,
    MenuItem,
    MenuSeparator,
    MenuTrigger,
  } from '@ui-sdk/svelte/menu';
  import {
    Pagination,
    PaginationEllipsis,
    PaginationFirst,
    PaginationItem,
    PaginationLast,
    PaginationLink,
    PaginationList,
    PaginationNext,
    PaginationPrevious,
    createPaginationController,
  } from '@ui-sdk/svelte/pagination';
  import {
    Progress,
    ProgressIndicator,
    ProgressLabel,
    ProgressTrack,
  } from '@ui-sdk/svelte/progress';
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectItemText,
    SelectTrigger,
    SelectValue,
  } from '@ui-sdk/svelte/select';
  import { Toggle, ToggleGroup } from '@ui-sdk/svelte/toggle';
  import {
    Toolbar,
    ToolbarButton,
    ToolbarGroup,
    ToolbarSeparator,
  } from '@ui-sdk/svelte/toolbar';
  import {
    Tooltip,
    TooltipArrow,
    TooltipContent,
    TooltipTrigger,
  } from '@ui-sdk/svelte/tooltip';

  type Project = {
    code: string;
    name: string;
    due: string;
    unread?: number;
    category: { label: string; color: string };
    members: { total: number; people: [initial: string, color: string][] };
    progress: {
      value: number | null;
      label: string;
      status?: 'warning' | 'success';
    };
    selected?: boolean;
    menuOpen?: boolean;
    tooltipOpen?: boolean;
  };

  const projects: Project[] = [
    {
      code: 'PRJ-2041',
      name: '官網改版 2027',
      due: '12/20',
      category: { label: '產品設計', color: 'indigo' },
      members: {
        total: 18,
        people: [
          ['王', 'blue'],
          ['林', 'orange'],
          ['陳', 'green'],
          ['張', 'purple'],
        ],
      },
      progress: { value: 68, label: '68%' },
      selected: true,
      menuOpen: true,
    },
    {
      code: 'PRJ-2057',
      name: '行動 App 2.0',
      due: '01/15',
      unread: 3,
      category: { label: '行動應用', color: 'blue' },
      members: {
        total: 15,
        people: [
          ['李', 'pink'],
          ['黃', 'tiffany'],
          ['吳', 'sky'],
          ['劉', 'salmon'],
        ],
      },
      progress: { value: 35, label: '落後 3 天', status: 'warning' },
      selected: true,
      tooltipOpen: true,
    },
    {
      code: 'PRJ-1988',
      name: '會員資料平台',
      due: '11/30',
      category: { label: '基礎建設', color: 'teal' },
      members: {
        total: 23,
        people: [
          ['蔡', 'lavender'],
          ['楊', 'light-gold'],
          ['許', 'ice'],
          ['鄭', 'green'],
        ],
      },
      progress: { value: 100, label: '已完成', status: 'success' },
    },
    {
      code: 'PRJ-2063',
      name: '春季行銷活動',
      due: '03/01',
      unread: 12,
      category: { label: '行銷活動', color: 'rose' },
      members: {
        total: 16,
        people: [
          ['周', 'orange'],
          ['謝', 'blue'],
          ['郭', 'pink'],
          ['洪', 'purple'],
        ],
      },
      progress: { value: null, label: '等待開始' },
    },
  ];

  const owners = ['王小明', '林佳穎', '陳志豪', '張雅婷'];
  const tags = ['設計系統', '行動版', '第四季'];
  const pageSizes = ['10', '20', '50'];

  // Go-to-page moves the pagination through its controller.
  const pages = createPaginationController();
  const jumpToPage = (event: SubmitEvent) => {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const page = Number(new FormData(form).get('page'));
    if (page) pages.setPage(page);
  };
</script>

<div class="sc-projects">
  <header class="sc-projects-head">
    <nav data-slot="breadcrumb" aria-label="Breadcrumb">
      <ol data-slot="breadcrumb-list"
        ><li data-slot="breadcrumb-item"
          ><a data-slot="breadcrumb-link" href="#workspace">工作區</a></li
        ><li data-slot="breadcrumb-separator" aria-hidden="true"></li
        ><li data-slot="breadcrumb-item"
          ><a data-slot="breadcrumb-link" href="#projects">專案</a></li
        ><li data-slot="breadcrumb-separator" aria-hidden="true"></li
        ><li data-slot="breadcrumb-item"
          ><span data-slot="breadcrumb-page" aria-current="page">全部專案</span></li
        ></ol
      >
    </nav>
    <div class="sc-projects-title-row">
      <div class="sc-projects-heading">
        <h1 class="sc-projects-title">專案列表</h1>
        <span class="sc-projects-total">共 128 個專案</span>
      </div>
      <Button data-theme="primary">新增專案</Button>
    </div>
  </header>

  <div class="sc-projects-filters">
    <div class="sc-projects-search">
      <InputGroup data-variant="search-primary">
        <Input aria-label="搜尋專案" placeholder="搜尋專案名稱或代號" />
        <InputClear aria-label="清除搜尋" />
      </InputGroup>
    </div>
    <ToggleGroup multiple defaultValue={['mine']} data-variant="chips" aria-label="快速篩選">
      <Toggle value="mine">我負責的</Toggle>
      <Toggle value="active">進行中</Toggle>
    </ToggleGroup>
    <div class="sc-projects-fields">
      <div class="sc-projects-field">
        <Combobox>
          <div data-slot="combobox-input-group">
            <ComboboxInput aria-label="負責人" placeholder="負責人" />
            <ComboboxTrigger aria-label="選擇負責人" />
          </div>
          <ComboboxContent sideOffset={8}>
            <ComboboxList>
              {#each owners as name (name)}
                <ComboboxItem value={name}>
                  <ComboboxItemText>{name}</ComboboxItemText>
                  <ComboboxItemIndicator />
                </ComboboxItem>
              {/each}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
      <div class="sc-projects-field">
        <Autocomplete>
          <div data-slot="autocomplete-input-group">
            <AutocompleteInput aria-label="標籤" placeholder="標籤" />
            <AutocompleteTrigger aria-label="顯示標籤建議" />
          </div>
          <AutocompleteContent sideOffset={8}>
            <AutocompleteList>
              {#each tags as tag (tag)}
                <AutocompleteItem value={tag}>
                  <AutocompleteItemText>{tag}</AutocompleteItemText>
                </AutocompleteItem>
              {/each}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      </div>
    </div>
  </div>

  <section data-slot="card">
    <div data-slot="table-container">
      <table data-slot="table" class="sc-projects-table">
        <thead data-slot="table-header">
          <tr data-slot="table-row">
            <th data-slot="table-head">
              <Checkbox defaultChecked="indeterminate" aria-label="全選本頁">
                <CheckboxIndicator />
              </Checkbox>
            </th>
            <th data-slot="table-head">專案名稱</th>
            <th data-slot="table-head" class="sc-projects-col-category">類別</th>
            <th data-slot="table-head" class="sc-projects-col-members">成員</th>
            <th data-slot="table-head" class="sc-projects-col-progress">進度</th>
            <th data-slot="table-head" aria-label="操作"></th>
          </tr>
        </thead>
        <tbody data-slot="table-body">
          {#each projects as project (project.code)}
            <tr data-slot="table-row" data-selected={project.selected || undefined}>
              <td data-slot="table-cell">
                <Checkbox defaultChecked={project.selected} aria-label={`選取 ${project.name}`}>
                  <CheckboxIndicator />
                </Checkbox>
              </td>
              <td data-slot="table-cell">
                <div class="sc-projects-name">
                  {project.name}
                  {#if project.unread && project.tooltipOpen}
                    <Tooltip defaultOpen>
                      <TooltipTrigger class="sc-projects-unread" aria-label={`${project.unread} 則未讀留言`}>
                        <span data-slot="badge" data-size="md">{project.unread}</span>
                      </TooltipTrigger>
                      <TooltipContent side="right" sideOffset={8}>
                        <TooltipArrow />{project.unread} 則未讀留言
                      </TooltipContent>
                    </Tooltip>
                  {:else if project.unread}
                    <span data-slot="badge" data-size="md">{project.unread}</span>
                  {/if}
                </div>
                <div class="sc-projects-meta">{project.code} · 截止 {project.due}</div>
              </td>
              <td data-slot="table-cell">
                <span data-slot="tag" data-variant="tint" data-color={project.category.color}>
                  <span data-slot="tag-action">
                    <span data-slot="tag-label">{project.category.label}</span>
                  </span>
                </span>
              </td>
              <td data-slot="table-cell">
                <div
                  data-slot="avatar-group"
                  data-variant="overlapping"
                  aria-label={`${project.members.total} 位成員`}
                >
                  {#each project.members.people as [initial, color] (initial)}
                    <Avatar data-color={color}>
                      <AvatarFallback>{initial}</AvatarFallback>
                    </Avatar>
                  {/each}
                  <span data-slot="avatar-group-count">
                    +{project.members.total - project.members.people.length}
                  </span>
                </div>
              </td>
              <td data-slot="table-cell">
                <Progress value={project.progress.value} data-status={project.progress.status}>
                  <ProgressTrack>
                    <ProgressIndicator />
                  </ProgressTrack>
                  <ProgressLabel>{project.progress.label}</ProgressLabel>
                </Progress>
              </td>
              <td data-slot="table-cell">
                <Menu defaultOpen={project.menuOpen} modal={false} dismissible={!project.menuOpen}>
                  <!-- Empty: the table styles draw the ⋯. -->
                  <MenuTrigger>
                    {#snippet render({ props })}
                      <button
                        {...props}
                        type="button"
                        data-slot="button"
                        data-variant="text"
                        data-size="icon-lg"
                        aria-label={`${project.name} 的更多操作`}
                      ></button>
                    {/snippet}
                  </MenuTrigger>
                  <MenuContent side="bottom" align="end" sideOffset={8}>
                    <MenuItem value="edit">編輯</MenuItem>
                    <MenuItem value="copy-link">複製連結</MenuItem>
                    <MenuItem value="archive">封存</MenuItem>
                    <MenuSeparator />
                    <MenuItem value="delete" destructive>刪除</MenuItem>
                  </MenuContent>
                </Menu>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
    <!-- 128 projects, 10 a page: 13 pages. -->
    <div data-slot="table-pagination">
      <Pagination
        pageCount={13}
        defaultPage={1}
        controller={pages}
        aria-label="專案分頁"
      >
        <PaginationList>
          <PaginationItem>
            <PaginationFirst aria-label="第一頁" />
          </PaginationItem>
          <PaginationItem>
            <PaginationPrevious aria-label="上一頁" />
          </PaginationItem>
          {#each [1, 2, 3, 4, 5] as page (page)}
            <PaginationItem>
              <PaginationLink {page} />
            </PaginationItem>
          {/each}
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext aria-label="下一頁" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLast aria-label="最後一頁" />
          </PaginationItem>
        </PaginationList>
      </Pagination>
      <form data-slot="table-pagination-jump" onsubmit={jumpToPage}>
        <label for="sc-projects-jump">前往第</label>
        <Input id="sc-projects-jump" name="page" inputmode="numeric" />
        <span>頁 / 共 13 頁</span>
      </form>
      <div data-slot="table-pagination-page-size">
        <Select defaultValue="10">
          <SelectTrigger aria-label="每頁筆數">
            <SelectValue />
          </SelectTrigger>
          <SelectContent sideOffset={8}>
            {#each pageSizes as size (size)}
              <SelectItem value={size}>
                <SelectItemText>{size}</SelectItemText>
              </SelectItem>
            {/each}
          </SelectContent>
        </Select>
        <span>筆資料 / 頁</span>
      </div>
      <span data-slot="table-pagination-summary" aria-live="polite"
        >第 1 - 10 筆，共 128 筆</span
      >
    </div>
  </section>

  <section data-slot="card">
    <div data-slot="card-header">
      <h2 data-slot="card-title">近期活動</h2>
      <div data-slot="card-action">
        <div data-slot="button-group" role="group" aria-label="切換週次">
          <Button data-theme="default">上一週</Button>
          <Button data-theme="default">本週</Button>
          <Button data-theme="default">下一週</Button>
        </div>
      </div>
    </div>
    <div
      data-slot="card-content"
      class="sc-projects-activity"
      aria-busy="true"
      aria-label="載入近期活動"
    >
      <div data-slot="skeleton" data-shape="circle" class="sc-projects-activity-avatar"></div>
      <div class="sc-projects-activity-lines">
        <div data-slot="skeleton" class="sc-projects-activity-title"></div>
        <div data-slot="skeleton" class="sc-projects-activity-text"></div>
        <div data-slot="skeleton" class="sc-projects-activity-time"></div>
      </div>
    </div>
  </section>

  <Toolbar data-variant="batch" aria-label="批次操作">
    <ToolbarGroup>
      <span data-slot="toolbar-count">已選 <strong>2</strong> 個</span>
    </ToolbarGroup>
    <ToolbarGroup
      ><ToolbarButton>封存</ToolbarButton
      ><ToolbarButton>移動</ToolbarButton
      ><ToolbarButton>刪除</ToolbarButton
      ><ToolbarSeparator
      /><ToolbarButton aria-label="取消選取"
    /></ToolbarGroup>
  </Toolbar>
</div>
