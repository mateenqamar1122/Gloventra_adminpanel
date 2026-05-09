import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bell, FileText, Building2, Package, Eye, CheckCircle, Clock, AlertCircle, Loader2, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface Notification {
  id: string;
  type: 'rfq' | 'b2b_order' | 'bulk_order' | 'b2b_registration';
  title: string;
  message: string;
  company: string | null;
  contact_email: string | null;
  product_name: string | null;
  quantity: number | null;
  order_value: number | null;
  item_count: number | null;
  priority: 'low' | 'medium' | 'high';
  status: string;
  is_read: boolean;
  created_at: string;
}

const AdminNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('b2b_notifications' as any)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching notifications:', error);
      toast.error('Failed to load notifications');
    } else {
      setNotifications((data as unknown as Notification[]) || []);
    }
    setLoading(false);
  };

  const markAsRead = async (notificationId: string) => {
    const { error } = await supabase
      .from('b2b_notifications' as any)
      .update({ is_read: true })
      .eq('id', notificationId);

    if (error) {
      toast.error('Failed to mark as read');
    } else {
      setNotifications(notifications.map(n =>
        n.id === notificationId ? { ...n, is_read: true } : n
      ));
      toast.success('Notification marked as read');
    }
  };

  const markAllAsRead = async () => {
    const unreadIds = notifications.filter(n => !n.is_read).map(n => n.id);
    if (unreadIds.length === 0) return;

    const { error } = await supabase
      .from('b2b_notifications' as any)
      .update({ is_read: true })
      .in('id', unreadIds);

    if (error) {
      toast.error('Failed to mark all as read');
    } else {
      setNotifications(notifications.map(n => ({ ...n, is_read: true })));
      toast.success('All notifications marked as read');
    }
  };

  const handleAction = async (notificationId: string, action: 'approve' | 'reject' | 'respond') => {
    const notification = notifications.find(n => n.id === notificationId);
    if (!notification) return;

    let newStatus = '';
    switch (action) {
      case 'approve':
        newStatus = 'approved';
        break;
      case 'reject':
        newStatus = 'rejected';
        break;
      case 'respond':
        newStatus = 'responded';
        break;
    }

    const { error } = await supabase
      .from('b2b_notifications' as any)
      .update({ status: newStatus, is_read: true })
      .eq('id', notificationId);

    if (error) {
      toast.error('Failed to update notification');
    } else {
      setNotifications(notifications.map(n =>
        n.id === notificationId ? { ...n, status: newStatus, is_read: true } : n
      ));
      
      if (action === 'approve') {
        toast.success(`${notification.type === 'b2b_order' ? 'Order' : 'Request'} approved successfully`);
      } else if (action === 'reject') {
        toast.error(`${notification.type === 'b2b_order' ? 'Order' : 'Request'} rejected`);
      } else {
        toast.success('Response sent successfully');
      }
    }
  };

  const deleteNotification = async (notificationId: string) => {
    const { error } = await supabase
      .from('b2b_notifications' as any)
      .delete()
      .eq('id', notificationId);

    if (error) {
      toast.error('Failed to delete notification');
    } else {
      setNotifications(notifications.filter(n => n.id !== notificationId));
      toast.success('Notification deleted');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
      case 'pending_approval':
      case 'pending_verification':
        return <Clock className="w-4 h-4 text-orange-500" />;
      case 'approved':
      case 'completed':
      case 'responded':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'rejected':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'quoted':
        return <FileText className="w-4 h-4 text-blue-500" />;
      default:
        return <Bell className="w-4 h-4 text-gray-500" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'rfq':
        return <FileText className="w-5 h-5 text-blue-500" />;
      case 'b2b_order':
      case 'bulk_order':
        return <Package className="w-5 h-5 text-green-500" />;
      case 'b2b_registration':
        return <Building2 className="w-5 h-5 text-purple-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes} minutes ago`;
    if (hours < 24) return `${hours} hours ago`;
    return `${days} days ago`;
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;
  const rfqNotifications = notifications.filter(n => n.type === 'rfq');
  const orderNotifications = notifications.filter(n => ['b2b_order', 'bulk_order'].includes(n.type));
  const registrationNotifications = notifications.filter(n => n.type === 'b2b_registration');

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">B2B Notifications</h1>
          <p className="text-muted-foreground mt-2">Manage RFQs, bulk orders, and B2B registrations</p>
        </div>
        <div className="flex gap-3">
          <Badge variant="secondary" className="text-lg px-4 py-2">
            {unreadCount} unread
          </Badge>
          {unreadCount > 0 && (
            <Button variant="outline" onClick={markAllAsRead}>
              Mark All Read
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">
            All Notifications
            {unreadCount > 0 && (
              <Badge className="ml-2 bg-red-500 text-white text-xs">{unreadCount}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="rfq">
            RFQs ({rfqNotifications.length})
          </TabsTrigger>
          <TabsTrigger value="orders">
            Orders ({orderNotifications.length})
          </TabsTrigger>
          <TabsTrigger value="registrations">
            Registrations ({registrationNotifications.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>All Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              {notifications.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Bell className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No notifications yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border rounded-lg ${
                        !notification.is_read ? 'bg-blue-50 border-blue-200' : 'bg-gray-50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          {getTypeIcon(notification.type)}
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold text-foreground">{notification.title}</h3>
                              <Badge className={`text-xs ${getPriorityColor(notification.priority)}`}>
                                {notification.priority}
                              </Badge>
                              {getStatusIcon(notification.status)}
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>

                            <div className="grid grid-cols-2 gap-4 text-sm">
                              {notification.company && (
                                <div>
                                  <span className="font-medium">Company:</span> {notification.company}
                                </div>
                              )}
                              <div>
                                <span className="font-medium">Time:</span> {formatTime(notification.created_at)}
                              </div>
                              {notification.quantity && (
                                <div>
                                  <span className="font-medium">Quantity:</span> {notification.quantity} units
                                </div>
                              )}
                              {notification.order_value && (
                                <div>
                                  <span className="font-medium">Value:</span> ${notification.order_value.toLocaleString()}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          {!notification.is_read && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => markAsRead(notification.id)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          )}

                          {notification.status === 'pending' && (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleAction(notification.id, 'approve')}
                                className="text-green-600 hover:text-green-700"
                              >
                                Approve
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleAction(notification.id, 'reject')}
                                className="text-red-600 hover:text-red-700"
                              >
                                Reject
                              </Button>
                            </>
                          )}

                          {notification.status === 'pending_approval' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleAction(notification.id, 'approve')}
                            >
                              Review Order
                            </Button>
                          )}

                          {notification.type === 'rfq' && notification.status !== 'responded' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleAction(notification.id, 'respond')}
                            >
                              Send Quote
                            </Button>
                          )}

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteNotification(notification.id)}
                            className="text-red-500 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rfq">
          <Card>
            <CardHeader>
              <CardTitle>Request for Quote (RFQ) Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              {rfqNotifications.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No RFQ notifications</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {rfqNotifications.map((notification) => (
                    <div key={notification.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{notification.product_name || notification.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {notification.company} - {notification.quantity} units
                          </p>
                          <p className="text-xs text-muted-foreground">{formatTime(notification.created_at)}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => markAsRead(notification.id)}>
                            View Details
                          </Button>
                          <Button size="sm" onClick={() => handleAction(notification.id, 'respond')}>
                            Send Quote
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>B2B Order Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              {orderNotifications.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No order notifications</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orderNotifications.map((notification) => (
                    <div key={notification.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{notification.company || notification.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            ${notification.order_value?.toLocaleString() || '0'} - {notification.item_count || 0} items
                          </p>
                          <p className="text-xs text-muted-foreground">{formatTime(notification.created_at)}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => markAsRead(notification.id)}>
                            View Order
                          </Button>
                          <Button size="sm" onClick={() => handleAction(notification.id, 'approve')}>
                            Process
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="registrations">
          <Card>
            <CardHeader>
              <CardTitle>B2B Registration Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              {registrationNotifications.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Building2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No registration notifications</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {registrationNotifications.map((notification) => (
                    <div key={notification.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{notification.company || notification.title}</h3>
                          <p className="text-sm text-muted-foreground">{notification.contact_email}</p>
                          <p className="text-xs text-muted-foreground">{formatTime(notification.created_at)}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => markAsRead(notification.id)}>
                            View Profile
                          </Button>
                          <Button size="sm" onClick={() => handleAction(notification.id, 'approve')}>
                            Approve
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminNotifications;