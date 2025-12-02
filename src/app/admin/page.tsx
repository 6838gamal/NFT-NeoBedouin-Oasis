
"use client"

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { salesData, usersData, rarityData } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Users, DollarSign, Gem } from "lucide-react";
import { useLanguage } from '@/hooks/use-language';

const whitelist = [
  { address: '0x123...abc', status: 'Minted', statusKey: 'admin_minted' },
  { address: '0x456...def', status: 'Available', statusKey: 'admin_available' },
  { address: '0x789...ghi', status: 'Available', statusKey: 'admin_available' },
  { address: '0xabc...123', status: 'Minted', statusKey: 'admin_minted' },
];

export default function AdminPage() {
  const { t } = useLanguage();
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-2">{t('admin_title')}</h1>
        <p className="text-muted-foreground text-lg">{t('admin_subtitle')}</p>
      </div>

      <Tabs defaultValue="analytics" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="analytics">{t('admin_tabs_analytics')}</TabsTrigger>
          <TabsTrigger value="management">{t('admin_tabs_whitelist')}</TabsTrigger>
          <TabsTrigger value="controls">{t('admin_tabs_controls')}</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('admin_revenue_title')}</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">345.6 ETH</div>
                <p className="text-xs text-muted-foreground">{t('admin_revenue_desc')}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('admin_users_title')}</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">+2,350</div>
                <p className="text-xs text-muted-foreground">{t('admin_users_desc')}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{t('admin_minted_title')}</CardTitle>
                <Gem className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4,321</div>
                <p className="text-xs text-muted-foreground">{t('admin_minted_desc')}</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
            <Card className="lg:col-span-4">
              <CardHeader>
                <CardTitle>{t('admin_sales_overview_title')}</CardTitle>
              </CardHeader>
              <CardContent className="pl-2">
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={salesData}>
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
                    <Tooltip cursor={{fill: 'hsl(var(--muted))'}} contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }}/>
                    <Bar dataKey="Sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle>{t('admin_rarity_title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie data={rarityData} cx="50%" cy="50%" labelLine={false} outerRadius={120} dataKey="value" nameKey="name" label={({ name, percent }) => `${t(name)} ${(percent * 100).toFixed(0)}%`}>
                      {rarityData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                    </Pie>
                    <Tooltip contentStyle={{backgroundColor: 'hsl(var(--background))'}}/>
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="management" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('admin_whitelist_title')}</CardTitle>
              <CardDescription>{t('admin_whitelist_desc')}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4">
                <Input placeholder={t('admin_whitelist_placeholder')}/>
                <Button>{t('admin_whitelist_add_button')}</Button>
              </div>
              <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('admin_table_address')}</TableHead>
                    <TableHead>{t('admin_table_status')}</TableHead>
                    <TableHead className="text-right">{t('admin_table_action')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {whitelist.map(item => (
                    <TableRow key={item.address}>
                      <TableCell className="font-mono">{item.address}</TableCell>
                      <TableCell>{t(item.statusKey)}</TableCell>
                      <TableCell className="text-right"><Button variant="destructive" size="sm">{t('admin_remove_button')}</Button></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="controls" className="mt-6">
           <Card>
            <CardHeader>
              <CardTitle>{t('admin_controls_title')}</CardTitle>
              <CardDescription>{t('admin_controls_desc')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <Label htmlFor="presale-switch" className="font-semibold">{t('admin_controls_presale')}</Label>
                <Switch id="presale-switch" />
              </div>
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <Label htmlFor="publicsale-switch" className="font-semibold">{t('admin_controls_public_sale')}</Label>
                <Switch id="publicsale-switch" defaultChecked/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="max-mint" className="font-semibold">{t('admin_controls_max_mint')}</Label>
                <Input id="max-mint" type="number" defaultValue="5"/>
              </div>
              <div className="flex gap-4">
                 <Button variant="secondary" className="w-full">{t('admin_controls_batch_mint')}</Button>
                 <Button variant="destructive" className="w-full">{t('admin_controls_airdrop')}</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
